// ================= CART LOAD =================

let buyNowProduct = JSON.parse(localStorage.getItem("buyNowProduct"));

let cart = [];

if(buyNowProduct){

    cart = [buyNowProduct];

}
else{

    cart = JSON.parse(localStorage.getItem("cart")) || [];

}
let cartItems = document.getElementById("cartItems");
let subtotalBox = document.getElementById("subtotal");
let totalBox = document.getElementById("total");


let subtotal = 0;
let deliveryCharge = 50;

let selectedUPIApp = "";



// ================= DISPLAY CART =================

cart.forEach(item => {

let price = Number(
    String(item.price || 0)
    .replace(/[₹,]/g,"")
);
   


   

let qty = item.quantity || 1;

subtotal += price * qty;

    cartItems.innerHTML += `

    <div class="product">

        <span>
            ${item.name}
            <br>
            Qty : ${item.quantity}
        </span>


        <span>
            ₹${price * item.quantity}
        </span>


    </div>

    `;


});



subtotalBox.innerText = subtotal;

totalBox.innerText = subtotal + deliveryCharge;






// ================= PAYMENT CHANGE =================


function paymentChange(){


let paymentMethod =
document.querySelector(
'input[name="payment"]:checked'
).value;



let paymentBox =
document.getElementById("paymentBox");




// ================= UPI =================


if(paymentMethod === "UPI"){


paymentBox.innerHTML = `


<h3>UPI Payment</h3>


<input 
type="text"
id="upi"
placeholder="Enter UPI ID (example@upi)">



<p class="or">
OR Pay Using UPI Apps
</p>




<div class="upi-apps">


<button type="button"
onclick="selectUPI('Google Pay')">

📱 Google Pay

</button>



<button type="button"
onclick="selectUPI('PhonePe')">

📱 PhonePe

</button>



<button type="button"
onclick="selectUPI('Paytm')">

📱 Paytm

</button>



</div>





<div class="qr-box">


<h4>Scan QR Code</h4>


<img 
src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=ArtVersePayment"
alt="QR Code">



</div>





<input
type="text"
id="transaction"
placeholder="Enter UPI Transaction ID">


`;



}





// ================= CARD =================


else if(paymentMethod === "CARD"){



paymentBox.innerHTML = `


<h3>Card Payment</h3>


<input
type="text"
id="cardNumber"
placeholder="Card Number">


<input
type="text"
placeholder="Expiry Date">


<input
type="password"
placeholder="CVV">


`;



}





// ================= COD =================


else{


paymentBox.innerHTML = `


<p>

Cash On Delivery Selected.
Pay after receiving your order.

</p>


`;


}



}






// ================= UPI APP SELECT =================


function selectUPI(app){


selectedUPIApp = app;


alert(app + " Selected");


}








// ================= PLACE ORDER =================


function placeOrder(){



let name =
document.getElementById("name").value;


let email =
document.getElementById("email").value;


let mobile =
document.getElementById("mobile").value;


let address =
document.getElementById("address").value;


let pincode =
document.getElementById("pincode").value;




let payment =
document.querySelector(
'input[name="payment"]:checked'
);






// EMPTY CHECK


if(
name=="" ||
email=="" ||
mobile=="" ||
address=="" ||
pincode==""

){


alert("Please fill all delivery details");

return;

}





// EMAIL CHECK


let emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;



if(!emailPattern.test(email)){


alert("Enter valid email");

return;

}





// MOBILE CHECK


if(!/^[0-9]{10}$/.test(mobile)){


alert("Enter valid mobile number");

return;

}





// PINCODE CHECK


if(!/^[0-9]{6}$/.test(pincode)){


alert("Enter valid pincode");

return;

}





if(!payment){


alert("Select payment method");

return;

}





let paymentType =
payment.value;






// UPI VALIDATION


if(paymentType==="UPI"){


let upi =
document.getElementById("upi").value;


let transaction =
document.getElementById("transaction").value;



if(
upi=="" &&
selectedUPIApp==""

){


alert("Select UPI ID or UPI App");

return;

}



if(transaction==""){


alert("Enter Transaction ID");

return;

}



}







// CARD VALIDATION


if(paymentType==="CARD"){


let card =
document.getElementById("cardNumber").value;



if(card==""){


alert("Enter card details");

return;

}


}







// SAVE ORDER


let order = {


orderId:
"ART"+Math.floor(Math.random()*999999),


customerName:name,


email:email,


mobile:mobile,


address:address,


amount:
subtotal + deliveryCharge,


payment:
paymentType,


upiApp:
selectedUPIApp,


date:
new Date().toLocaleString()


};


let orders =
JSON.parse(localStorage.getItem("orders")) || [];


orders.push(order);


localStorage.setItem(
    "orders",
    JSON.stringify(orders)
);











localStorage.removeItem("cart");





alert(
"🎉 Order Placed Successfully!"
);





window.location.href =
"order-success.html";



}

