function finalPrice(p){ if (p.sale > 0) { return p.sale; }
  return p.price; }

function showProducts(){
  var text = document.getElementById("search").value.toLowerCase(); var cat = document.getElementById("category").value;
  var sort = document.getElementById("sort").value;
  var list = [];
  for (var i = 0; i < products.length; i++){ var p = products[i];
    if ((cat == "All" || p.cat == cat) && p.name.toLowerCase().indexOf(text) != -1){ list.push(p); }
  }

  if (sort == "low"){ list.sort(function(a,b){ return finalPrice(a) - finalPrice(b); }); }
  if (sort == "high"){list.sort(function(a,b){ return finalPrice(b) - finalPrice(a); });}
  if (sort == "name"){ list.sort(function(a,b){ return a.name.localeCompare(b.name); }); }
  if (sort == "promo"){ list.sort(function(a,b){ return b.sale - a.sale; }); }

  var html = "";
  for (var j = 0; j < list.length; j++){
    var x = list[j];
    var price = "<span class='price'>&#8369;" + x.price.toFixed(2) + "</span>";
    if (x.sale > 0){ price = "<span class='sale'>&#8369;" + x.sale.toFixed(2) + "</span> <span class='old'>&#8369;" + x.price.toFixed(2) + "</span>"; }
    html += "<div class='col-6 col-md-4 col-lg-3'><div class='product-card'>";
    html += "<img src='images/" + x.img + "' alt='" + x.name + "'>";
      html += "<h3>" + x.name + "</h3>" + price + "</div></div>";
  }

  document.getElementById("grid").innerHTML = html;
  document.getElementById("count").innerHTML = list.length + " product(s) found";
  if (list.length == 0){ document.getElementById("count").innerHTML = "No products found. Try another word or choose All."; }
}

var q = window.location.search;
if (q.indexOf("cat=") != -1){ document.getElementById("category").value = q.split("cat=")[1]; }

document.getElementById("search").addEventListener("keyup", showProducts);
document.getElementById("category").addEventListener("change", showProducts);
 document.getElementById("sort").addEventListener("change", showProducts);
showProducts();
