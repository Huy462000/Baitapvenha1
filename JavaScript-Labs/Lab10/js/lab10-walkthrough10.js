$(function () {
  // Ẩn biểu tượng loading lúc mới mở trang
  $(".animLoading").hide();

  $("#consume").click(function () {
    // Hiện biểu tượng loading khi bắt đầu gửi yêu cầu
    $(".animLoading").show();

    var url =
      "https://www.randyconnolly.com/funwebdev/services/travel/cities.php";

    $.get(url)
      // 1. Chạy trước tiên nếu lấy dữ liệu thành công
      .done(function (data) {
        $.each(data, function (index, value) {
          var li = $("<li/>").html(value.name);
          li.appendTo("div#results ul");
        });
      })
      // 2. Chạy nếu xảy ra lỗi (trước hàm always)
      .fail(function (xhr, status, error) {
        alert("failed loading data - status=" + status + " error=" + error);
      })
      // 3. Luôn chạy sau cùng để ẩn biểu tượng loading
      .always(function (data) {
        $(".animLoading").fadeOut("slow");
      });
  });
});
