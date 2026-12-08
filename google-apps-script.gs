/**
 * ============================================================
 * GOOGLE APPS SCRIPT — LƯU DANH SÁCH THAM DỰ (RSVP) & SỔ LƯU BÚT
 * Cách dùng:
 * 1. Tạo 1 Google Sheet mới (sheets.new)
 * 2. Vào Tiện ích mở rộng (Extensions) -> Apps Script
 * 3. Xóa code mặc định, dán toàn bộ file này vào và bấm Lưu
 * 4. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment)
 *    - Loại: Ứng dụng web (Web app)
 *    - Thực thi với tư cách: Tôi (Me)
 *    - Người có quyền truy cập: Bất kỳ ai (Anyone)
 * 5. Copy đường dẫn Web app URL và dán vào config.js -> api.googleScriptUrl
 * ============================================================
 */

function getOrCreateSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || "{}");
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const now = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");

    if (data.type === "rsvp") {
      const sheet = getOrCreateSheet(ss, "RSVP", [
        "Thời gian gửi",
        "Họ và tên",
        "Trạng thái tham dự",
        "Số lượng khách",
        "Khách mời của",
        "Ghi chú",
      ]);
      sheet.appendRow([
        now,
        data.name || "",
        data.attendance || "",
        data.guests || "1",
        data.side || "",
        data.note || "",
      ]);
    } else if (data.type === "wish") {
      const sheet = getOrCreateSheet(ss, "LoiChuc", [
        "Thời gian gửi",
        "Họ và tên",
        "Quan hệ / Phía",
        "Lời chúc",
      ]);
      sheet.appendRow([
        now,
        data.name || "",
        data.side || "Khách mời",
        data.message || "",
      ]);
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "ok" })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getOrCreateSheet(ss, "LoiChuc", [
      "Thời gian gửi",
      "Họ và tên",
      "Quan hệ / Phía",
      "Lời chúc",
    ]);

    const rows = sheet.getDataRange().getValues();
    const wishes = [];
    for (let i = rows.length - 1; i >= 1; i--) {
      const [time, name, side, message] = rows[i];
      if (name && message) {
        wishes.push({
          time: String(time || ""),
          name: String(name),
          side: String(side || "Khách mời"),
          message: String(message),
        });
      }
    }

    return ContentService.createTextOutput(JSON.stringify({ wishes: wishes })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ wishes: [], error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
