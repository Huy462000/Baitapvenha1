$(function () {
  // Bước 2: Khi di chuột vào ảnh nhỏ (mouseover), tạo popup hiển thị ảnh kích thước lớn hơn (medium)
  $("figure img").on("mouseover", function (e) {
    // Lấy thuộc tính alt và đường dẫn src của ảnh hiện tại, đổi thư mục "small" thành "medium"
    var alt = $(this).attr("alt");
    var src = $(this).attr("src");
    var newsrc = src.replace("small", "medium");

    // Tạo động thẻ <div id="preview"> chứa ảnh lớn và chú thích
    var preview = $('<div id="preview"></div>');
    var image = $('<img src="' + newsrc + '">');
    var caption = $("<p>" + alt + "</p>");

    preview.append(image);
    preview.append(caption);
    $("body").append(preview);

    // Chuyển ảnh nhỏ đang trỏ chuột sang màu xám
    $(this).addClass("gray");

    // Hiệu ứng hiện dần khung xem trước trong 1000ms
    $("#preview").fadeIn(1000);
  });

  // Bước 3: Định nghĩa 2 hàm xóa khung xem trước và cập nhật vị trí theo chuột
  function removePreview() {
    $(this).removeClass("gray");
    $("#preview").remove();
  }

  function movePreview(e) {
    $("#preview")
      .css("top", e.pageY - 10 + "px")
      .css("left", e.pageX + 30 + "px");
  }

  // Bước 4: Gắn sự kiện rời chuột (mouseleave) và di chuyển chuột (mousemove)
  $("figure img").on("mouseleave", removePreview);
  $("figure img").on("mousemove", movePreview);
});
