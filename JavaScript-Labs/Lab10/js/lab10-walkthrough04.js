$(function () {
  // Kết nối chuỗi (chaining) nhiều bộ lắng nghe sự kiện trên .panel
  $(".panel")
    .on("mousemove", function (e) {
      $("#message").html("x=" + e.pageX + " y=" + e.pageY);
    })
    .on("mouseleave", function (e) {
      $("#message").html("goodbye!");
    })
    .on("click", function () {
      $("#message").html("stopped move reporting");
      $(".panel").off("mousemove");
    });
});
