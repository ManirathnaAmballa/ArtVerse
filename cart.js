









let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartItems = document.getElementById("cartItems");
let subtotal = document.getElementById("subtotal");
let delivery = document.getElementById("delivery");
let totalPrice = document.getElementById("totalPrice");
let checkoutBtn = document.querySelector(".checkout-btn");



function displayCart(){


    cartItems.innerHTML = "";


    if(cart.length === 0){


        cartItems.innerHTML = `

            <h2>Your Cart is Empty 🛒</h2>

            <p>Add some products to continue shopping.</p>

        `;


        subtotal.innerText = 0;

        delivery.innerText = 0;

        totalPrice.innerText = 0;


        checkoutBtn.disabled = true;


        localStorage.setItem("cart",JSON.stringify(cart));


        updateNavbarCart();

        return;

    }



    checkoutBtn.disabled = false;



    let total = 0;



    cart.forEach((product,index)=>{

  let price = Number(
    String(product.price)
    .replace(/[₹,]/g,"")
);



        let quantity = product.quantity || 1;



        let item = document.createElement("div");

        item.classList.add("cart-item");



        item.innerHTML = `


        <img src="${product.image}">


        <div>


            <h3>${product.name}</h3>


            <p>Price: ₹${price}</p>


            <button onclick="decrease(${index})">
                -
            </button>


            <span>
                ${quantity}
            </span>


            <button onclick="increase(${index})">
                +
            </button>



            <button onclick="removeItem(${index})">
                Remove
            </button>


        </div>


        `;



        cartItems.appendChild(item);



        total += price * quantity;


    });



    subtotal.innerText = total;


    delivery.innerText = 50;


    totalPrice.innerText = total + 50;



    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    updateNavbarCart();

}




function increase(index){


    cart[index].quantity = 
    (cart[index].quantity || 1) + 1;


    displayCart();

}




function decrease(index){


    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }


    displayCart();

}
function clearCart() {

    localStorage.removeItem("cart");

    cart = [];

    displayCart();

}




function removeItem(index){


    cart.splice(index,1);


    displayCart();

}
function updateNavbarCart(){

    let cartCount = document.getElementById("cartCount");

    if(cartCount){

        cartCount.innerText = cart.length;

    }

}







displayCart();

function addToCart(id){

    let product;


    // Best Sellers search

    if(typeof bestSellers !== "undefined"){

        Object.values(bestSellers).forEach(category=>{

            let found = category.find(
                item => item.id == id
            );

            if(found){
                product = found;
            }

        });

    }



    // New Arrivals search

    if(!product && typeof newArrivals !== "undefined"){

        product = newArrivals.find(
            item => item.id == id
        );

    }



    // Products search

    if(!product && typeof products !== "undefined"){

        if(Array.isArray(products)){

            product = products.find(
                item => item.id == id
            );

        }

    }



    if(product){

        let exist = cart.find(
            item => item.id == id
        );


        if(exist){

            exist.quantity++;

        }
        else{

            cart.push({
                ...product,
                quantity:1
            });

        }


        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );


        alert("Added to Cart 🛒");

    }
    else{

        alert("Product not found!");

    }

}


function buyNow(id){

 let product = allProducts.find(
    product => product.id == id
);


    if(product){

        let buyProduct = [
            {
                ...product,
                quantity:1
            }
        ];


        localStorage.setItem(
            "cart",
            JSON.stringify(buyProduct)
        );


        window.location.href="checkout.html";

    }

}
function addToWishlist(id){

    let product;


    if(typeof bestSellers !== "undefined"){

        Object.values(bestSellers).forEach(category=>{

            let found = category.find(
                item=>item.id == id
            );

            if(found){
                product = found;
            }

        });

    }


    if(typeof newArrivals !== "undefined" && !product){

        product = newArrivals.find(
            item=>item.id == id
        );

    }



    let wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];



    let exist =
    wishlist.find(item=>item.id == id);



    if(exist){

        alert("❤️ Already in Wishlist");

        return;

    }



    if(product){

        wishlist.push(product);


        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );


        alert("❤️ Added to Wishlist");

    }

}