$(function () {
  // Tạo phần tử thẻ <img> mới bằng jQuery (thêm ../ vì file HTML nằm trong thư mục EX5/)
  var img = $('<img src="../images/art/thumbs/13030.jpg" >');

  // Chèn ảnh vào ngay phía trước khối .panel (Bước 8)
  var panel = $(".panel");
  img.insertBefore(panel);
});
