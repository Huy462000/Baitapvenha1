/* Gắn sự kiện submit cho form sau khi trang tải xong */
function init() {
  document
    .getElementById("sampleForm")
    .addEventListener("submit", checkForEmptyFields);
}

window.addEventListener("load", init);

/* Kiểm tra các ô nhập liệu không được để trống */
function checkForEmptyFields(e) {
  // Ẩn khung thông báo lỗi trước mỗi lần kiểm tra mới
  var errorArea = document.getElementById("errors");
  errorArea.className = "hidden";

  var cssSelector = "input[type=text], input[type=password]";
  var fields = document.querySelectorAll(cssSelector);

  // Duyệt qua các ô input để tìm ô nào đang rỗng
  var fieldList = [];
  for (var i = 0; i < fields.length; i++) {
    if (fields[i].value == null || fields[i].value == "") {
      // Chặn form gửi dữ liệu đi nếu có ô bị bỏ trống
      e.preventDefault();
      fieldList.push(fields[i]);
    }
  }

  // Tạo chuỗi thông báo lỗi và hiển thị ra khung #errors
  var msg = "The following fields can't be empty: ";
  if (fieldList.length > 0) {
    for (var i = 0; i < fieldList.length; i++) {
      msg += fieldList[i].id + ",";
    }
    errorArea.innerHTML = "<p>" + msg + "</p>";
    errorArea.className = "visible";
  }
}
