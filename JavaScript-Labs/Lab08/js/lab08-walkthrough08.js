// Biến toàn cục (Global scope)
var boxClass = "movingDiv";

// Hàm tạo thẻ div có tham số num và trả về chuỗi HTML
function outputBox(num) {
  var box = "<div class='" + boxClass + "' id='div" + num + "'>";
  box += "This is div " + num;
  box += "</div>";
  return box;
}
