$(function () {
  $("button").click(function () {
    $("#box")
      // Chuyển động 1: Sang phải 495px, giữ nguyên độ rõ (opacity: 1) và thu chiều cao còn 50px
      .animate({
        left: "495px",
        opacity: "1",
        height: "50px",
      })
      // Chuyển động 2: Trượt xuống dưới 400px và làm mờ đi (opacity: 0.2)
      .animate({
        top: "400px",
        opacity: "0.2",
      })
      // Chuyển động 3: Phóng to chiều cao lên 200px chậm trong 2000ms (2 giây)
      .animate(
        {
          height: "200px",
        },
        2000,
      );
  });
});
