var isIncluded = true;

function calculateTotal(price, quantity) {
  var subtotal = price * quantity;
  return subtotal + calculateTax(subtotal);

  // Hàm lồng bên trong (Nested function)
  function calculateTax(subtotal) {
    return subtotal * 0.05;
  }
}

function output(message) {
  document.write("<p>" + message + "</p>");
}

// 1. Gán hàm calculateTotal vào một biến (Functions as Objects)
var order = calculateTotal;
output(order(10, 2));

// 2. Hàm có kiểm tra giá trị mặc định (Default parameters)
function printTotals(price, quantity) {
  if (typeof quantity === "undefined") {
    quantity = 1;
  }
  if (typeof price === "undefined") {
    price = 10;
  }
  var total = price * quantity;
  output("Total = " + total);
}

printTotals();
printTotals(20);
printTotals(20, 5); /* code goes here */
