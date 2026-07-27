// ================= GET PRODUCT ID =================

let urlParams = new URLSearchParams(window.location.search);

let productId = Number(
    urlParams.get("product") || urlParams.get("id")
);


// ================= COMBINE ALL PRODUCTS =================

let allProducts = [];


// Best Sellers

if(typeof bestSellers !== "undefined"){

    Object.values(bestSellers).forEach(category => {

        category.forEach(item => {

            allProducts.push(item);

        });

    });

}


// New Arrivals

if(typeof newArrivals !== "undefined"){

    newArrivals.forEach(item=>{

        allProducts.push(item);

    });

}


// Category Products

if(typeof products !== "undefined"){

    if(Array.isArray(products)){

        products.forEach(item=>{
            allProducts.push(item);
        });

    }

    else{

        Object.values(products).forEach(category=>{

            category.forEach(item=>{

                allProducts.push(item);

            });

        });

    }

}


// ================= FIND PRODUCT =================


let product = allProducts.find(item => 
    item.id === productId
);



if(!product){

    product = allProducts[0];

}



// ================= DISPLAY DETAILS =================


document.getElementById("productImage").src =
product.image;


document.getElementById("productName").innerText =
product.name;


document.getElementById("productPrice").innerText =
product.price;


document.getElementById("productDescription").innerText =
product.description || "Premium quality product from ArtVerse";



document.getElementById("productRating").innerHTML =
"⭐".repeat(Math.round(product.rating)) +
" ("+product.rating+"/5)";




// ================= ADD TO CART =================


document.getElementById("addCartBtn")
.addEventListener("click",function(){


let cart =
JSON.parse(localStorage.getItem("cart")) || [];



let exist =
cart.find(item=>item.id===product.id);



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



alert("✅ Product Added to Cart");


});




// ================= WISHLIST =================


document.getElementById("wishlistBtn")
.addEventListener("click",function(){


let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];



let exist =
wishlist.find(item=>item.id===product.id);



if(exist){

alert("❤️ Already in Wishlist");
return;

}



wishlist.push(product);



localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);



alert("❤️ Added to Wishlist");


});




// ================= BUY NOW =================


document.getElementById("buyNowBtn")
.addEventListener("click",function(){


let cart =
JSON.parse(localStorage.getItem("cart")) || [];



cart.push({

    ...product,
    quantity:1

});



localStorage.setItem(
"cart",
JSON.stringify(cart)
);



window.location.href="checkout.html";


});




// ================= RELATED PRODUCTS =================


let relatedContainer =
document.getElementById("relatedContainer");


if(relatedContainer){


let related =
allProducts.filter(item =>

item.id !== product.id &&
item.category === product.category

);



related.slice(0,4).forEach(item=>{


relatedContainer.innerHTML += `

<div class="related-card">

<img src="${item.image}">

<h3>${item.name}</h3>

<p>₹${item.price}</p>


<button onclick="window.location.href='product.html?product=${item.id}'">

View Product

</button>


</div>

`;


});


}