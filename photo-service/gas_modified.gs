const SHEET_NAME = 'シート1';
const USERS_SHEET = 'users';
const NOTICES_SHEET = 'notices';
const CHUNK_SIZE = 45000;
const GAS_API_VERSION = 4;

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin-photo';
const ARCHIVE_SHEET = 'archived_photos';
const ADMIN_TOKEN_PROP_KEY = 'ADMIN_PERSISTENT_SESSION_TOKEN';

function splitBase64Chunks_(base64Data) {
  const chunks = [];
  for (let i = 0; i < base64Data.length; i += CHUNK_SIZE) {
    chunks.push(base64Data.slice(i, i + CHUNK_SIZE));
  }
  return chunks;
}

function estimateBase64Bytes_(base64Pure) {
  const padding = (base64Pure.match(/=+$/) || [''])[0].length;
  return Math.max(0, Math.floor((base64Pure.length * 3) / 4) - padding);
}

function sha256Hex_(text) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, text, Utilities.Charset.UTF_8);
  return bytes.map((b) => ('0' + (b & 0xff).toString(16)).slice(-2)).join('');
}

function getOrCreateSheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (headers && headers.length) {
      sheet.appendRow(headers);
    }
  }
  return sheet;
}

function ensureUserStatusColumn_() {
  const sheet = getOrCreateSheet_(USERS_SHEET, ['username', 'passwordHash', 'salt', 'createdAt', 'sessionToken', 'status']);
  if (sheet.getLastColumn() < 6) sheet.getRange(1, 6).setValue('status');
  if (sheet.getLastColumn() < 7) sheet.getRange(1, 7).setValue('profileImage');
  return sheet;
}

function getAdminPersistentToken_() {
  const props = PropertiesService.getScriptProperties();
  let token = props.getProperty(ADMIN_TOKEN_PROP_KEY);
  if (!token) {
    token = Utilities.getUuid();
    props.setProperty(ADMIN_TOKEN_PROP_KEY, token);
  }
  return token;
}

function verifySessionToken_(token) {
  if (!token) return null;

  const adminToken = PropertiesService.getScriptProperties().getProperty(ADMIN_TOKEN_PROP_KEY);
  if (adminToken && token === adminToken) {
    return { username: ADMIN_USER, role: 'admin' };
  }

  const usersSheet = ensureUserStatusColumn_();
  const lastRow = usersSheet.getLastRow();
  if (lastRow >= 2) {
    const rows = usersSheet.getRange(2, 1, lastRow - 1, 6).getValues();
    for (let i = 0; i < rows.length; i++) {
      const [uName, , , , uToken, status] = rows[i];
      if (uName && String(uToken) === token) {
        if (String(status || 'active').toLowerCase() === 'suspended') return null;
        return { username: String(uName), role: 'user', rowNumber: i + 2 };
      }
    }
  }
  return null;
}

function archiveUserPhotos_(username) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const source = ss.getSheetByName(SHEET_NAME);
  if (!source || source.getLastRow() < 2) return 0;
  const lastCol = source.getLastColumn();
  const archive = getOrCreateSheet_(ARCHIVE_SHEET, []);
  const headers = source.getRange(1, 1, 1, lastCol).getValues()[0].concat(['archivedAt', 'deletedUsername']);
  if (archive.getLastRow() === 0) archive.appendRow(headers);
  else if (archive.getLastColumn() < headers.length) archive.getRange(1, 1, 1, headers.length).setValues([headers]);
  const rows = source.getRange(2, 1, source.getLastRow() - 1, lastCol).getValues();
  const removeRows = [];
  rows.forEach((row, i) => {
    if (String(row[2] || '') === username) {
      archive.appendRow(row.concat([new Date(), username]));
      removeRows.push(i + 2);
    }
  });
  removeRows.reverse().forEach(r => source.deleteRow(r));
  return removeRows.length;
}

function getArchivedPhotos_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ARCHIVE_SHEET);
  if (!sheet || sheet.getLastRow() < 2) return [];
  const values = sheet.getDataRange().getValues();
  return values.slice(1).map((row, idx) => {
    const chunks = row.slice(7, row.length - 2).filter(v => typeof v === 'string' && v);
    return {
      rowNumber: idx + 2,
      createdAt: row[0] instanceof Date ? Utilities.formatDate(row[0], 'Asia/Tokyo', 'yyyy年MM月dd日 HH:mm:ss') : String(row[0] || ''),
      photographer: String(row[2] || row[row.length - 1] || '削除済みユーザー'),
      memo: String(row[3] || ''),
      base64Data: chunks.join('')
    };
  });
}

function jsonResponse_(obj) {
  // APIバージョンはすべての応答に付与する。画像データの有無には依存しない。
  const response = Object.assign({ version: GAS_API_VERSION }, obj || {});
  return ContentService.createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

function getUsersSummary_() {
  const sheet = getOrCreateSheet_(USERS_SHEET, ['username', 'passwordHash', 'salt', 'createdAt', 'sessionToken']);
  const lastRow = sheet.getLastRow();
  const users = [];
  if (lastRow >= 2) {
    const rows = sheet.getRange(2, 1, lastRow - 1, 6).getValues();
    rows.forEach((r) => {
      if (!r[0]) return;
      users.push({
        username: String(r[0]),
        createdAt: r[3] instanceof Date ? Utilities.formatDate(r[3], 'Asia/Tokyo', 'yyyy-MM-dd HH:mm') : String(r[3] || ''),
        status: String(r[5] || 'active')
      });
    });
  }
  return users;
}

function getNotices_() {
  const sheet = getOrCreateSheet_(NOTICES_SHEET, ['id', 'title', 'body', 'createdAt', 'author']);
  const lastRow = sheet.getLastRow();
  const notices = [];
  if (lastRow >= 2) {
    const rows = sheet.getRange(2, 1, lastRow - 1, 5).getValues();
    rows.forEach((r) => {
      if (!r[0]) return;
      notices.push({
        id: String(r[0]),
        title: String(r[1] || ''),
        body: String(r[2] || ''),
        createdAt: r[3] instanceof Date ? Utilities.formatDate(r[3], 'Asia/Tokyo', 'yyyy-MM-dd HH:mm') : String(r[3] || ''),
        author: String(r[4] || ADMIN_USER)
      });
    });
  }
  notices.reverse();
  return notices;
}

function loadPhotosData_(session) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const photos = [];
  let totalBytes = 0;
  const userStatsMap = new Map();
  const dateStatsMap = new Map();

  if (sheet && sheet.getLastRow() >= 2) {
    const lastRow = sheet.getLastRow();
    const colCount = Math.max(sheet.getLastColumn(), 7);
    const rows = sheet.getRange(2, 1, lastRow - 1, colCount).getValues();

    rows.forEach((row, idx) => {
      const [createdAt, dateKey, photographer, memo, url, fileId, bytes, ...chunkCols] = row;
      const base64Chunks = chunkCols.filter((c) => typeof c === 'string' && c.length > 0);
      const joinedBase64 = base64Chunks.join('');
      if (!url && !joinedBase64) return;

      const authorName = String(photographer || '未登録');
      const rawDateKey = dateKey instanceof Date
        ? Utilities.formatDate(dateKey, 'Asia/Tokyo', 'yyyy年MM月dd日')
        : String(dateKey || '日付不明');
      const oldDateMatch = rawDateKey.match(/^(\\d{4})-(\\d{2})-(\\d{2})$/);
      const dKey = oldDateMatch
        ? `${oldDateMatch[1]}年${oldDateMatch[2]}月${oldDateMatch[3]}日`
        : rawDateKey;
      const sizeBytes = Number(bytes) || 0;

      totalBytes += sizeBytes;

      if (!userStatsMap.has(authorName)) {
        userStatsMap.set(authorName, { username: authorName, count: 0, bytes: 0, chunkCount: 0 });
      }
      const uStat = userStatsMap.get(authorName);
      uStat.count += 1;
      uStat.bytes += sizeBytes;
      uStat.chunkCount += base64Chunks.length;

      if (!dateStatsMap.has(dKey)) {
        dateStatsMap.set(dKey, { dateKey: dKey, count: 0, bytes: 0 });
      }
      const dStat = dateStatsMap.get(dKey);
      dStat.count += 1;
      dStat.bytes += sizeBytes;

      if (!session) return;
      if (session.role !== 'admin' && authorName !== session.username) return;

      photos.push({
        rowNumber: idx + 2,
        createdAt: createdAt instanceof Date
          ? Utilities.formatDate(createdAt, 'Asia/Tokyo', 'yyyy年MM月dd日 HH:mm:ss')
          : (createdAt ? (function () {
              const parsed = new Date(createdAt);
              return isNaN(parsed.getTime())
                ? String(createdAt)
                : Utilities.formatDate(parsed, 'Asia/Tokyo', 'yyyy年MM月dd日 HH:mm:ss');
            })() : ''),
        dateKey: dKey,
        photographer: authorName,
        memo: String(memo || ''),
        url: String(url || ''),
        fileId: String(fileId || ''),
        bytes: sizeBytes,
        chunkCount: base64Chunks.length,
        base64Data: joinedBase64
      });
    });
  }

  photos.reverse();

  return {
    totalBytes: totalBytes,
    photos: photos,
    userStats: Array.from(userStatsMap.values()),
    dateStats: Array.from(dateStatsMap.values()).sort((a, b) => (a.dateKey < b.dateKey ? 1 : -1))
  };
}

function doGet(e) {
  try {
    const token = (e && e.parameter && e.parameter.token) || '';
    const session = verifySessionToken_(token);
    const notices = getNotices_();

    if (!session) {
      return jsonResponse_({
        ok: true,
        authenticated: false,
        notices: notices,
        photos: [],
        totalBytes: 0,
        userStats: [],
        dateStats: [],
        users: []
      });
    }

    const photoData = loadPhotosData_(session);
    const users = session.role === 'admin' ? getUsersSummary_() : [];

    return jsonResponse_({
      ok: true,
      authenticated: true,
      role: session.role,
      username: session.username,
      notices: notices,
      totalBytes: photoData.totalBytes,
      photos: photoData.photos,
      userStats: photoData.userStats,
      dateStats: photoData.dateStats,
      users: users
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message });
  }
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    // login / register は画像配列を必要としない独立したAPI処理。
    // action が明示されていない場合に限り、従来互換のアップロードとして扱う。
    const action = String(data.action || 'upload');

    // プロフィール画像の保存・削除（本人のみ）
    if (action === 'set_profile_image') {
      const session = verifySessionToken_(data.token);
      if (!session) return jsonResponse_({ ok: false, error: 'ログインが必要です' });
      const image = String(data.imageBase64 || '');
      if (image && !/^data:image\/(png|jpeg|jpg|gif|webp);base64,[A-Za-z0-9+/=]+$/.test(image)) {
        return jsonResponse_({ ok: false, error: '画像データが不正です' });
      }
      if (image.length > 1500000) return jsonResponse_({ ok: false, error: 'プロフィール画像が大きすぎます' });
      if (session.role === 'admin') PropertiesService.getScriptProperties().setProperty('ADMIN_PROFILE_IMAGE', image);
      else ensureUserStatusColumn_().getRange(session.rowNumber, 7).setValue(image);
      return jsonResponse_({ ok: true });
    }

    // 削除済みアカウントの写真はAdminだけが閲覧可能
    if (action === 'get_archived_photos') {
      const session = verifySessionToken_(data.token);
      if (!session || session.role !== 'admin') return jsonResponse_({ ok: false, error: '管理者権限が必要です' });
      return jsonResponse_({ ok: true, photos: getArchivedPhotos_() });
    }

    // 1. アカウント登録（初回登録・パスワード付き・永続トークン発行）
    if (action === 'register') {
      const username = String(data.username || '').trim();
      const password = String(data.password || '');
      if (!username || !password) {
        return jsonResponse_({ ok: false, error: 'ユーザー名とパスワードを入力してください' });
      }
      if (username.toLowerCase() === ADMIN_USER) {
        return jsonResponse_({ ok: false, error: 'このユーザー名は登録できません' });
      }

      const usersSheet = ensureUserStatusColumn_();
      const lastRow = usersSheet.getLastRow();
      if (lastRow >= 2) {
        const existing = usersSheet.getRange(2, 1, lastRow - 1, 1).getValues().flat();
        if (existing.some((u) => String(u) === username)) {
          return jsonResponse_({ ok: false, error: 'すでに登録されているユーザー名です' });
        }
      }

      const salt = Utilities.getUuid();
      const hash = sha256Hex_(salt + ':' + password);
      const token = Utilities.getUuid();
      usersSheet.appendRow([username, hash, salt, new Date(), token, 'active']);

      return jsonResponse_({ ok: true, token: token, role: 'user', username: username, profileImage: String(usersSheet.getRange(i + 2, 7).getValue() || '') });
    }

    // 2. ログイン（管理者 admin/admin または 撮影者アカウント・永続トークン発行）
    if (action === 'login') {
      const username = String(data.username || '').trim();
      const password = String(data.password || '');

      if (username === ADMIN_USER && password === ADMIN_PASS) {
        const token = getAdminPersistentToken_();
        return jsonResponse_({ ok: true, token: token, role: 'admin', username: ADMIN_USER, profileImage: String(PropertiesService.getScriptProperties().getProperty('ADMIN_PROFILE_IMAGE') || '') });
      }

      const usersSheet = ensureUserStatusColumn_();
      const lastRow = usersSheet.getLastRow();
      if (lastRow >= 2) {
        const rows = usersSheet.getRange(2, 1, lastRow - 1, 6).getValues();
        for (let i = 0; i < rows.length; i++) {
          const [uName, uHash, uSalt, , uToken, accountStatus] = rows[i];
          if (String(uName) === username) {
            const checkHash = sha256Hex_(String(uSalt) + ':' + password);
            if (checkHash === String(uHash)) {
              if (String(accountStatus || 'active').toLowerCase() === 'suspended') {
                return jsonResponse_({ ok: false, error: 'このアカウントは管理者によって停止されています' });
              }
              const token = String(uToken || Utilities.getUuid());
              if (!uToken) {
                usersSheet.getRange(i + 2, 5).setValue(token);
              }
              return jsonResponse_({ ok: true, token: token, role: 'user', username: username, profileImage: String(usersSheet.getRange(i + 2, 7).getValue() || '') });
            }
          }
        }
      }
      return jsonResponse_({ ok: false, error: 'ユーザー名またはパスワードが正しくありません' });
    }

    // 3. 自分のアカウント削除（自動ログインも解除）
    if (action === 'delete_account') {
      const session = verifySessionToken_(data.token);
      if (!session) {
        return jsonResponse_({ ok: false, error: 'ログインが必要です' });
      }
      if (session.role === 'admin') {
        return jsonResponse_({ ok: false, error: '管理者アカウントは削除できません' });
      }
      const usersSheet = ensureUserStatusColumn_();
      const lastRow = usersSheet.getLastRow();
      if (lastRow >= 2) {
        const rows = usersSheet.getRange(2, 1, lastRow - 1, 1).getValues();
        for (let i = 0; i < rows.length; i++) {
          if (String(rows[i][0]) === session.username) {
            archiveUserPhotos_(session.username);
            usersSheet.deleteRow(i + 2);
            return jsonResponse_({ ok: true });
          }
        }
      }
      return jsonResponse_({ ok: false, error: 'アカウントが見つかりません' });
    }

    // 4. 管理者機能：ユーザーの利用停止・再開
    if (action === 'set_user_status') {
      const session = verifySessionToken_(data.token);
      if (!session || session.role !== 'admin') return jsonResponse_({ ok: false, error: '管理者権限が必要です' });
      const targetUser = String(data.username || '').trim();
      if (!targetUser || targetUser.toLowerCase() === ADMIN_USER) return jsonResponse_({ ok: false, error: 'Adminアカウントは変更できません' });
      const status = data.status === 'suspended' ? 'suspended' : 'active';
      const usersSheet = ensureUserStatusColumn_();
      const lastRow = usersSheet.getLastRow();
      if (lastRow >= 2) {
        const rows = usersSheet.getRange(2, 1, lastRow - 1, 1).getValues();
        for (let i = 0; i < rows.length; i++) {
          if (String(rows[i][0]) === targetUser) {
            usersSheet.getRange(i + 2, 6).setValue(status);
            if (status === 'suspended') usersSheet.getRange(i + 2, 5).setValue('');
            return jsonResponse_({ ok: true, username: targetUser, status: status });
          }
        }
      }
      return jsonResponse_({ ok: false, error: '対象のユーザーが見つかりません' });
    }

    // 5. 管理者機能：スプレッドシート原文テキストの閲覧（写真のBase64本体は除外）
    if (action === 'get_sheet_raw') {
      const session = verifySessionToken_(data.token);
      if (!session || session.role !== 'admin') return jsonResponse_({ ok: false, error: '管理者権限が必要です' });
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
      if (!sheet || sheet.getLastRow() < 1) return jsonResponse_({ ok: true, rawText: '(シートは空です)', rowCount: 0, columnCount: 0 });
      const rowCount = Math.min(sheet.getLastRow(), 300);
      const columnCount = Math.min(Math.max(sheet.getLastColumn(), 1), 7);
      const values = sheet.getRange(1, 1, rowCount, columnCount).getDisplayValues();
      const rawText = values.map(row => row.map(cell => String(cell).replace(/\\r?\\n/g, ' ')).join('\\t')).join('\\n');
      return jsonResponse_({
        ok: true, rawText: rawText,
        rowCount: sheet.getLastRow(), columnCount: sheet.getLastColumn(),
        shownRows: rowCount, shownColumns: columnCount,
        note: '安全性と応答サイズのため、画像Base64データ列（H列以降）は表示対象外です。最大300行を表示します。'
      });
    }

    // 6. 管理者機能：ユーザー削除
    if (action === 'delete_user') {
      const session = verifySessionToken_(data.token);
      if (!session || session.role !== 'admin') {
        return jsonResponse_({ ok: false, error: '管理者権限が必要です' });
      }
      const targetUser = String(data.username || '').trim();
      const usersSheet = ensureUserStatusColumn_();
      const lastRow = usersSheet.getLastRow();
      if (lastRow >= 2) {
        const rows = usersSheet.getRange(2, 1, lastRow - 1, 1).getValues();
        for (let i = 0; i < rows.length; i++) {
          if (String(rows[i][0]) === targetUser) {
            archiveUserPhotos_(targetUser);
            usersSheet.deleteRow(i + 2);
            return jsonResponse_({ ok: true });
          }
        }
      }
      return jsonResponse_({ ok: false, error: '対象のユーザーが見つかりません' });
    }

    // 5. 管理者機能：お知らせ投稿
    if (action === 'post_notice') {
      const session = verifySessionToken_(data.token);
      if (!session || session.role !== 'admin') {
        return jsonResponse_({ ok: false, error: '管理者権限が必要です' });
      }
      const title = String(data.title || '').trim();
      const body = String(data.body || '').trim();
      if (!title || !body) {
        return jsonResponse_({ ok: false, error: 'お知らせのタイトルと本文を入力してください' });
      }
      const noticesSheet = getOrCreateSheet_(NOTICES_SHEET, ['id', 'title', 'body', 'createdAt', 'author']);
      const id = Utilities.getUuid();
      noticesSheet.appendRow([id, title, body, new Date(), session.username]);
      return jsonResponse_({ ok: true, id: id });
    }

    // 6. 管理者機能：写真削除
    if (action === 'delete_photo') {
      const session = verifySessionToken_(data.token);
      if (!session) return jsonResponse_({ ok: false, error: 'ログインが必要です' });
      const rowNumber = Number(data.rowNumber || 0);
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
      if (!sheet || rowNumber < 2 || rowNumber > sheet.getLastRow()) {
        return jsonResponse_({ ok: false, error: '対象の行が見つかりません' });
      }
      const owner = String(sheet.getRange(rowNumber, 3).getValue() || '');
      if (session.role !== 'admin' && owner !== session.username) {
        return jsonResponse_({ ok: false, error: 'この写真を削除する権限がありません' });
      }
      sheet.deleteRow(rowNumber);
      return jsonResponse_({ ok: true });
    }

    // 7. ログアウト（ユーザーは自分のトークンを失効、Adminは管理者トークンを再発行）
    if (action === 'logout') {
      const session = verifySessionToken_(data.token);
      if (!session) return jsonResponse_({ ok: true });
      if (session.role === 'admin') {
        PropertiesService.getScriptProperties().setProperty(ADMIN_TOKEN_PROP_KEY, Utilities.getUuid());
        return jsonResponse_({ ok: true });
      }
      const usersSheet = ensureUserStatusColumn_();
      if (session.rowNumber && session.rowNumber <= usersSheet.getLastRow()) {
        usersSheet.getRange(session.rowNumber, 5).setValue('');
      }
      return jsonResponse_({ ok: true });
    }

    // 8. 写真の編集・差し替え（本人またはAdmin）
    if (action === 'update_photo') {
      const session = verifySessionToken_(data.token);
      if (!session) return jsonResponse_({ ok: false, error: 'ログインが必要です' });
      const rowNumber = Number(data.rowNumber || 0);
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
      if (!sheet || rowNumber < 2 || rowNumber > sheet.getLastRow()) {
        return jsonResponse_({ ok: false, error: '対象の写真が見つかりません' });
      }
      const owner = String(sheet.getRange(rowNumber, 3).getValue() || '');
      if (session.role !== 'admin' && owner !== session.username) {
        return jsonResponse_({ ok: false, error: 'この写真を編集する権限がありません' });
      }
      const base64Data = String(data.imageBase64 || '');
      const match = base64Data.match(/^data:(image\/\w+);base64,(.+)$/);
      if (!match) return jsonResponse_({ ok: false, error: '編集後の画像データが不正です' });
      const chunks = splitBase64Chunks_(base64Data);
      const sizeBytes = estimateBase64Bytes_(match[2]);
      const oldLastCol = sheet.getLastColumn();
      if (oldLastCol >= 8) sheet.getRange(rowNumber, 8, 1, oldLastCol - 7).clearContent();
      sheet.getRange(rowNumber, 5).setValue('');
      sheet.getRange(rowNumber, 6).setValue('');
      sheet.getRange(rowNumber, 7).setValue(sizeBytes);
      if (chunks.length) sheet.getRange(rowNumber, 8, 1, chunks.length).setValues([chunks]);
      if (data.memo !== undefined) sheet.getRange(rowNumber, 4).setValue(String(data.memo || ''));
      return jsonResponse_({ ok: true, bytes: sizeBytes, chunkCount: chunks.length });
    }

    // 9. 写真アップロード
    const session = verifySessionToken_(data.token);
    if (!session) {
      return jsonResponse_({ ok: false, error: 'ログインが必要です' });
    }

    // 撮影者名はクライアント入力を使わず、認証済みアカウント名に固定する。
    const photographer = session.username;
    const memo = String(data.memo || '');
    const images = Array.isArray(data.images) ? data.images : [];

    if (images.length === 0) {
      return jsonResponse_({ ok: false, error: '画像がありません' });
    }

    const sheet = getOrCreateSheet_(SHEET_NAME, ['日時', '撮影日', '撮影者', 'メモ', 'URL', 'ファイルID', '容量Bytes']);
    const saved = [];

    images.forEach((imgItem, idx) => {
      const base64Data = (imgItem && imgItem.imageBase64) || '';
      const match = base64Data.match(/^data:(image\/\w+);base64,(.+)$/);
      if (!match) return;

      const base64Pure = match[2];
      const sizeBytes = estimateBase64Bytes_(base64Pure);
      const now = new Date();
      const dateKey = Utilities.formatDate(now, 'Asia/Tokyo', 'yyyy年MM月dd日');

      const chunks = splitBase64Chunks_(base64Data);
      const rowData = [
        now,
        dateKey,
        photographer,
        memo,
        '',
        '',
        sizeBytes,
        ...chunks
      ];
      sheet.appendRow(rowData);
      saved.push({ index: idx + 1, bytes: sizeBytes, chunkCount: chunks.length });
    });

    return jsonResponse_({
      ok: true,
      count: saved.length,
      saved: saved
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message });
  }
}