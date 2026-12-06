// Bước 2: Chọn textarea #msgArea và gán giá trị
var msg = $("#msgArea");
msg.val("here is some new text");

// Bước 3: Đổi nội dung HTML của thẻ #first
$("#pageTitle").html("new Title");

// Bước 4: Đọc thuộc tính class của #msgArea và hiển thị vào ô nhập liệu
$("#msgArea").val("My class is " + $("#msgArea").attr("class"));

// Bước 5: Đổi màu nền tất cả các nút <button> thành màu đỏ
var buttons = $("button");
buttons.css("background-color", "red");

// Bước 6: Đổi màu nền thẻ <body> thành màu trắng ngà (ivory)
var temp = $("body");
temp.css("background-color", "ivory");

// Bước 7: Thêm class 'selected' cho các phần tử có class 'center-icons'
$(".center-icons").addClass("selected");
