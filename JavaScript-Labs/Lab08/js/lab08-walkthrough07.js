// 1. Tạo mảng các ngày trong tuần từ Thứ 2 đến Thứ 6
var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");

// 2. Thêm Thứ 7 vào cuối mảng (push) và Chủ Nhật vào đầu mảng (unshift)
daysOfWeek.push("Sat");
daysOfWeek.unshift("Sun");

// 3. Bắt đầu vẽ bảng HTML
document.write("<table border='1'>");
document.write("<tr>");

// Vòng lặp in tiêu đề các thứ (nếu tên dài hơn 3 ký tự như Tues, Thur thì in nghiêng)
for (var i = 0; i < daysOfWeek.length; i++) {
  var day;
  if (daysOfWeek[i].length < 4) {
    day = daysOfWeek[i];
  } else {
    day = "<em>" + daysOfWeek[i] + "</em>";
  }
  document.write("<th>" + day + "</th>");
}
document.write("</tr>");

// 4. Vòng lặp in các ngày từ 1 đến 30 (mỗi hàng 7 ngày)
for (var d = 1; d <= 30; d++) {
  if (d % 7 === 1) {
    document.write("<tr>");
  }
  document.write("<td>" + d + "</td>");
  if (d % 7 === 0) {
    document.write("</tr>");
  }
}
document.write("</tr>");
document.write("</table>");
/* add code here */
