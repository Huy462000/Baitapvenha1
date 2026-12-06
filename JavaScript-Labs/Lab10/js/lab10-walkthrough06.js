$(function () {
  // Bước 2: Nút Fade In (hiện dần ảnh trong 1000ms)
  $("#btnFadeIn").click(function () {
    $("figure").fadeIn(1000);
  });

  // Bước 3: Nút Fade Out (mờ dần ảnh trong 1000ms)
  $("#btnFadeOut").click(function () {
    $("figure").fadeOut(1000);
  });

  // Bước 4: Nút Toggle Fade (tự động đảo trạng thái mờ dần / hiện dần trong 500ms)
  $("#btnFade").click(function () {
    $("figure").fadeToggle(500);
  });

  // Bước 5: Nhóm 3 nút hiệu ứng trượt (Slide Down, Slide Up, Toggle Slide)
  $("#btnSlideDown").click(function () {
    $("figure").slideDown("slow");
  });

  $("#btnSlideUp").click(function () {
    $("figure").slideUp("slow");
  });

  $("#btnSlide").click(function () {
    $("figure").slideToggle(2000);
  });
});
