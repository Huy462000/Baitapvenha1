// define constructor function for Country objects
function Country(name, iso, capital, population) {
  this.name = name;
  this.iso = iso;
  this.capital = capital;
  this.population = population;
}

// create an array of country objects
var countries = [
  new Country("Bahamas", "BS", "Nassau", 301790),
  new Country("Canada", "CA", "Ottawa", 33679000),
  new Country("Germany", "DE", "Berlin", 81802257),
  new Country("Ghana", "GH", "Accra", 23832495),
  new Country("Spain", "ES", "Madrid", 46505963),
];
// Thêm một quốc gia mới vào cuối mảng bằng phương thức push()
countries.push(new Country("Ukraine", "UA", "Kiev", 45415596));
for (var i = 0; i < countries.length; i++) {
  var c = countries[i];
  document.write("<div class='box'>");
  document.write("<img src='../flags/" + c.iso + ".png' alt='" + c.name + "'>");
  document.write("<h2>" + c.name + "</h2>");
  document.write("<p>ISO: " + c.iso + "<br/>");
  document.write("Capital: " + c.capital + "<br/>");
  document.write("Population: " + c.population + "</p>");
  document.write("</div>");
}
