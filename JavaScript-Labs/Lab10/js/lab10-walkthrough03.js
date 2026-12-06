// Bước 2 & 3: Chọn tất cả ô nhập mật khẩu (đã comment lại theo yêu cầu Bước 3)
// $(':password').css('background-color', 'yellow');

// Bước 4: Chọn phần tử con thứ 4n (thứ 4, thứ 8...) bên trong thẻ <form> và tô nền vàng
$("form :nth-child(4n)").css("background-color", "yellow");

// Bước 5: Chọn tất cả thẻ <label> có chứa chữ "word" (ví dụ: Password) và đổi màu chữ thành đen
$('label:contains("word")').css("color", "black");
