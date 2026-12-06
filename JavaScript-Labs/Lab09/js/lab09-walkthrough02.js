var stories = document.getElementById("stories");

for (var i = 0; i < stories.childNodes.length; i++) {
  console.log(
    "child " +
      i +
      " =" +
      stories.childNodes[i] +
      " nodeType=" +
      stories.childNodes[i].nodeType,
  );

  // Bước 7: Đổi màu nền thành xanh lá cho các node không phải text (nodeType != 3 hoặc == 1)
  if (stories.childNodes[i].nodeType != 3) {
    stories.childNodes[i].style.backgroundColor = "green";
  }
}
