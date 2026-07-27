// ================= GET ORDER DETAILS =================

let orders = JSON.parse(localStorage.getItem("orders")) || [];

let order = orders[orders.length - 1];


let customerName = document.getElementById("customerName");
let orderId = document.getElementById("orderId");


// ================= DISPLAY ORDER =================

if(order){

    customerName.innerHTML =
    "Thank you, " + order.customerName + " ❤️";


    orderId.innerHTML =
    "#" + order.orderId;

}
else{

    customerName.innerHTML =
    "Thank you for your order ❤️";


    orderId.innerHTML =
    "N/A";

}


// ================= CONTINUE SHOPPING =================

function continueShopping(){

    window.location.href="index.html";

}