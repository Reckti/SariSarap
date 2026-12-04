var items = [];

var pick = document.getElementById("pick");
for (var i = 0; i < products.length; i++){
  var op = document.createElement("option"); op.value = i;
  var pr = products[i].price;
  if (products[i].sale > 0) { pr = products[i].sale; }
  op.text = products[i].name + " - P" + pr; pick.appendChild(op);
}

pick.addEventListener("change", function(){
  if (pick.value == "") { return; }
  var p = products[pick.value];
  document.getElementById("itemName").value = p.name;
  if (p.sale > 0) { document.getElementById("itemPrice").value = p.sale; }
  else { document.getElementById("itemPrice").value = p.price; }
});

function addItem(){
  var name = document.getElementById("itemName").value; var price = parseFloat(document.getElementById("itemPrice").value);
  var qty = parseInt(document.getElementById("itemQty").value);

  if (name == "" || isNaN(price) || isNaN(qty) || qty < 1){
    document.getElementById("error").innerHTML = "Please enter the item name, price, and quantity (at least 1).";
    return;
  }

  document.getElementById("error").innerHTML = "";
  items.push({name: name, price: price, qty: qty});
  document.getElementById("itemName").value = ""; document.getElementById("itemPrice").value = "";
  document.getElementById("itemQty").value = 1;
  pick.value = "";
  showList();
}

function removeItem(n){ items.splice(n, 1); showList(); }

function clearList(){ items = []; showList(); }

function showList(){
  var rows = ""; var total = 0;
  for (var i = 0; i < items.length; i++){
    var sub = items[i].price * items[i].qty;
    total = total + sub;
    rows += "<tr><td>" + items[i].name + "</td><td>" + items[i].price.toFixed(2) + "</td><td>" + items[i].qty + "</td><td>" + sub.toFixed(2) + "</td>";
    rows += "<td><button class='btn btn-sm btn-outline-danger' onclick='removeItem(" + i + ")'>X</button></td></tr>";
  }
  if (items.length == 0){ rows = "<tr><td colspan='5'>Your list is empty. Add an item first.</td></tr>"; }
  document.getElementById("list").innerHTML = rows;

  var budget = parseFloat(document.getElementById("budget").value);
  if (isNaN(budget)) { budget = 0; }
  var left = budget - total;

  document.getElementById("total").innerHTML = "&#8369;" + total.toFixed(2);
    document.getElementById("left").innerHTML = "&#8369;" + left.toFixed(2);

  var bar = document.getElementById("bar"); var percent = 0;
  if (budget > 0) { percent = total / budget * 100; }
  if (percent > 100) { percent = 100; }
  bar.style.width = percent + "%";

  var msg = document.getElementById("msg");
  if (items.length == 0) { msg.innerHTML = ""; bar.className = "progress-bar bg-success"; }
  else if (total > budget){
    msg.innerHTML = "<div class='alert alert-danger'>Over budget by &#8369;" + (total - budget).toFixed(2) + ". Remove an item or raise your budget.</div>";
    bar.className = "progress-bar bg-danger";
  }
  else {
    msg.innerHTML = "<div class='alert alert-success'>You are still within your budget.</div>";
    bar.className = "progress-bar bg-success";
  }
}

document.getElementById("addBtn").addEventListener("click", addItem);
document.getElementById("clearBtn").addEventListener("click", clearList);
 document.getElementById("budget").addEventListener("keyup", showList);
document.getElementById("budget").addEventListener("change", showList);
showList();
