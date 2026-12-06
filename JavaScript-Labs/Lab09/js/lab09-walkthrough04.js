// Bước 6: Hàm xử lý sự kiện click nút bấm (ẩn/hiện đoạn #content có hiệu ứng CSS3 + độ trễ)
function simpleHandler(event) {
  var content = document.getElementById("content");
  if (btn.innerHTML == "Hide") {
    btn.innerHTML = "Show";
    content.className = "makeItDisappear";
    // Đổi chế độ hiển thị sang none sau độ trễ 1000ms (1 giây)
    setTimeout(function () {
      content.style.display = "none";
    }, 1000);
  } else {
    btn.innerHTML = "Hide";
    content.style.display = "block";
    // Trả lại class ban đầu sau độ trễ 500ms (0.5 giây)
    setTimeout(function () {
      content.className = "makeItNormal";
    }, 500);
  }
}

// Gắn sự kiện click cho nút #testButton
var btn = document.getElementById("testButton");
btn.addEventListener("click", simpleHandler);

// Bước 3 & 4: Bắt sự kiện di chuột vào/ra khỏi ảnh #mainImage để đổi sang trắng đen và ngược lại
var img = document.getElementById("mainImage");

img.addEventListener("mouseover", function (event) {
  img.className = "makeItGray";
});

img.addEventListener("mouseout", function (event) {
  img.className = "makeItNormal";
});
