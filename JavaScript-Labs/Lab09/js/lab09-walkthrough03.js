// Bước 1: Tạo một thẻ <p> mới có nội dung văn bản và gắn vào khối #first
var first = document.getElementById("first");
var text = document.createTextNode("this is programmatically created");
var p = document.createElement("p");
p.appendChild(text);
first.appendChild(p);

// Bước 3: Xóa phần tử con có id="deleteThisOne" bên trong danh sách #iconList
var icons = document.getElementById("iconList");
icons.removeChild(document.getElementById("deleteThisOne"));
