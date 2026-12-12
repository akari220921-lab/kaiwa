/**
 * Nhận dữ liệu học viên từ app "Luyện nói tiếng Nhật" và ghi vào Google Sheet.
 * Cách dùng: xem HUONG-DAN.md. Dán toàn bộ file này vào Tiện ích mở rộng > Apps Script.
 */
const SHEET_NAME = 'HocVien';
const HEADERS = ['Ngày đăng ký', 'Họ tên', 'Email', 'Zalo', 'Số câu đã qua', 'Tổng số câu', 'Điểm TB (%)', 'Học gần nhất', 'Chi tiết điểm'];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sh.getRange('D:D').setNumberFormat('@'); // giữ số 0 đầu số Zalo
  }
  return sh;
}

// Không để công thức lọt vào Sheet (bảo vệ khi ai đó nhập "=..." vào ô)
function clean_(v, max) {
  let s = String(v == null ? '' : v).slice(0, max || 200);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function doPost(e) {
  try {
    record_(JSON.parse(e.postData.contents));
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('LOI: ' + err.message);
  }
}

// Mở link .../exec?test=1 để kiểm tra: app sẽ ghi một dòng thử vào tab HocVien.
function doGet(e) {
  const out = t => ContentService.createTextOutput(t);
  if (!(e && e.parameter && e.parameter.test)) return out('App Kaiwa: ket noi dang hoat dong. Them ?test=1 vao cuoi link de ghi thu mot dong.');
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) return out('LOI: Script nay chua gan voi Google Sheet. Hay mo Google Sheet > Tien ich mo rong > Apps Script va dan code vao do.');
    record_({ name: 'TEST - kiem tra ket noi', email: 'test@example.com', zalo: '0900000000', passed: 0, total: 0, avg: '', scores: {} });
    return out('THANH CONG: da ghi dong thu vao tab "' + SHEET_NAME + '" cua file "' + ss.getName() + '". Chi xoa dong thu nay sau khi xem nhe.');
  } catch (err) {
    return out('LOI: ' + err.message);
  }
}

function record_(d) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const email = clean_(d.email, 120).toLowerCase().trim();
    const zalo = String(d.zalo == null ? '' : d.zalo).replace(/[^\d+]/g, '').slice(0, 15);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !/^\+?\d{9,12}$/.test(zalo)) throw new Error('Email hoac Zalo khong hop le');
    const sh = getSheet_();
    const now = new Date();
    const last = sh.getLastRow();
    let row = 0;
    if (last > 1) {
      const keys = sh.getRange(2, 3, last - 1, 2).getDisplayValues(); // cột Email, Zalo
      for (let i = 0; i < keys.length; i++) {
        if (String(keys[i][0]).toLowerCase() === email && String(keys[i][1]).replace(/^'/, '') === zalo) { row = i + 2; break; }
      }
    }
    const passed = Number(d.passed) || 0, total = Number(d.total) || 0;
    const avg = d.avg === '' || d.avg == null ? '' : Number(d.avg) || 0;
    const detail = clean_(JSON.stringify(d.scores || {}), 5000);
    if (row) {
      const nm = clean_(d.name, 80);
      if (nm) sh.getRange(row, 2).setValue(nm);
      sh.getRange(row, 5, 1, 5).setValues([[passed, total, avg, now, detail]]);
    } else {
      sh.appendRow([now, clean_(d.name, 80), email, "'" + zalo, passed, total, avg, now, detail]);
    }
  } finally {
    lock.releaseLock();
  }
}

// Chạy hàm này 1 lần trong trình soạn thảo để tạo trang tính và cấp quyền.
function setup() { getSheet_(); }
