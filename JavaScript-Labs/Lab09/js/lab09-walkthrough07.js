// Hàm đổi màu nền khi ô nhập liệu nhận focus hoặc mất focus (blur)
function setBackground(e) {
  if (e.type == "focus") {
    e.target.style.backgroundColor = "#FFE393";
  } else if (e.type == "blur") {
    e.target.style.backgroundColor = "white";
  }
}

// Gắn sự kiện focus và blur cho tất cả các ô input text và password sau khi trang tải xong
window.addEventListener("load", function () {
  var cssSelector = "input[type=text], input[type=password]";
  var fields = document.querySelectorAll(cssSelector);

  for (var i = 0; i < fields.length; i++) {
    fields[i].addEventListener("focus", setBackground);
    fields[i].addEventListener("blur", setBackground);
  }
});
