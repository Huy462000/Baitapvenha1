// 1. Tạo đối tượng bằng cú pháp Object Literal
var order = {
  product: "Self Portrait in a Straw Hat",
  price: 15.0,
  quantity: 2,
  total: function () {
    return this.price * this.quantity;
  },
  output: function () {
    document.write("<p>Product=" + this.product);
    document.write("<br>Price=" + this.price);
    document.write("<br>Quantity=" + this.quantity);
    document.write("<br>Total=" + this.total());
  },
};

// Gọi phương thức output() của đối tượng order
order.output();

// 2. Tạo đối tượng bằng hàm khởi tạo (Constructor Function)
function Order(product, price, quantity) {
  this.product = product;
  this.price = price;
  this.quantity = quantity;
  this.total = function () {
    return this.price * this.quantity;
  };
  this.output = function () {
    document.write("<p>Product=" + this.product);
    document.write("<br>Price=" + this.price);
    document.write("<br>Quantity=" + this.quantity);
    document.write("<br>Total=" + this.total());
  };
}

// Tạo 2 đối tượng mới từ Constructor Order
var example1 = new Order("Self Portrait in a Straw Hat", 15, 2);
var example2 = new Order("Untitled #23", 10, 4);

// Xuất thông tin cả 2 đối tượng ra màn hình
example1.output();
example2.output();
