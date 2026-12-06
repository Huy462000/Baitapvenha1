// Bước 2: Chọn textarea theo ID và gán giá trị
var msg = document.getElementById("msgArea");
msg.value = "here is some text";

// Bước 3 & 4: Đổi nội dung tiêu đề trang
document.getElementById("pageTitle").innerHTML = "Even newer title";

// Bước 5 & 6: Lấy innerHTML và innerText của thẻ #first
msg.value = document.getElementById("first").innerHTML;
msg.value = document.getElementById("first").innerText;

// Bước 7: Lấy thuộc tính class của msgArea
msg.value = "My class is " + msg.getAttribute("class");

// Bước 8: Chọn theo tên thẻ (getElementsByTagName)
var elem = document.getElementsByTagName("textarea");
elem[0].value = "selected by tag name";

// Bước 9: Lấy nội dung tất cả thẻ <span>
elem = document.getElementsByTagName("span");
for (var i = 0; i < elem.length; i++) {
  document.getElementById("msgArea").value += "\n" + elem[i].innerText;
}

// Bước 10: Lấy nội dung các phần tử có class "count-number"
document.getElementById("msgArea").value = "";
var counts = document.getElementsByClassName("count-number");
for (var i = 0; i < counts.length; i++) {
  document.getElementById("msgArea").value += "\n" + counts[i].innerText;
}

// Bước 11 & 12: Dùng querySelector và querySelectorAll
var ps = document.querySelector("#first p");
document.getElementById("msgArea").value = ps.innerHTML;

document.getElementById("msgArea").value = "";
ps = document.querySelectorAll("#first p");
for (var i = 0; i < ps.length; i++) {
  document.getElementById("msgArea").value += ps[i].innerHTML + "\n";
}

// Bước 13: Ẩn khung msgArea bằng class "hidden" của Bootstrap
document.getElementById("msgArea").setAttribute("class", "hidden");

// Bước 14: Đổi màu nền của khối #features thành màu xanh lá
document.getElementById("features").style.backgroundColor = "green";
