const newArrivals = [

{
    id:1001,
    name:"Oversized Graphic T-Shirt",
    category:"fashion",
    image:"https://plus.unsplash.com/premium_photo-1690406382707-16d9cc7a83d5?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8b3ZlcnNpemVkJTIwZ3JhcGhpYyUyMHQlMjBzaGlydHxlbnwwfHwwfHx8MA%3D%3D",
    oldPrice:1499,
    price:899,
    rating:4.8,
    reviews:321,
    discount:"40% OFF",
    delivery:"FREE Delivery",
    description:"Premium cotton oversized graphic t-shirt with modern streetwear design."
},

{
    id:1002,
    name:"Denim Shirt",
    category:"fashion",
    image:"https://i.pinimg.com/736x/a4/90/10/a49010f8a3845e62cf3f7392877346db.jpg",
    oldPrice:2499,
    price:1599,
    rating:4.9,
    reviews:512,
    discount:"36% OFF",
    delivery:"FREE Delivery",
    description:"Stylish vintage denim shirt suitable for casual and outdoor wear."
},

{
    id:1003,
    name:"Minimal White Sneakers",
    category:"fashion",
    image:"https://i.pinimg.com/1200x/2f/63/70/2f637033933897440683e7f2f15f5335.jpg",
    oldPrice:3499,
    price:2299,
    rating:4.9,
    reviews:687,
    discount:"34% OFF",
    delivery:"FREE Delivery",
    description:"Comfortable white sneakers with premium cushioning."
},

{
    id:1004,
    name:"Luxury Analog Watch",
    category:"fashion",
    image:"https://i.pinimg.com/736x/8b/4c/a3/8b4ca3bffe87ee33102565c894342454.jpg",
    oldPrice:5999,
    price:3799,
    rating:5.0,
    reviews:741,
    discount:"37% OFF",
    delivery:"FREE Delivery",
    description:"Premium stainless steel analog watch for men."
},

{
    id:1005,
    name:"Women's Casual Hoodie",
    category:"fashion",
    image:"https://i.pinimg.com/736x/0a/09/0d/0a090db260988036de64bec9c81a12d0.jpg",
    oldPrice:2999,
    price:1799,
    rating:4.8,
    reviews:528,
    discount:"40% OFF",
    delivery:"FREE Delivery",
    description:"Soft fleece hoodie perfect for winter."
},

{
    id:1006,
    name:"Classic Leather Wallet",
    category:"fashion",
    image:"https://i.pinimg.com/736x/50/1d/2f/501d2f0f99cab82cde5b31f3080df728.jpg",
    oldPrice:1999,
    price:1199,
    rating:4.8,
    reviews:385,
    discount:"40% OFF",
    delivery:"FREE Delivery",
    description:"Premium leather wallet with multiple card slots."
},

{
    id:1007,
    name:"Wireless Bluetooth Speaker",
    category:"fashion",
    image:"https://i.pinimg.com/736x/73/9c/f4/739cf4fb409b69282005b06463ae1706.jpg",
    oldPrice:3499,
    price:2199,
    rating:4.9,
    reviews:574,
    discount:"37% OFF",
    delivery:"FREE Delivery",
    description:"Portable speaker with deep bass and long battery life."
},

{
    id:1008,
    name:"Designer Sunglasses",
    category:"fashion",
    image:"https://i.pinimg.com/1200x/7b/d3/b6/7bd3b6d6b8416ec57a76a76d01fcaa87.jpg",
    oldPrice:2299,
    price:1399,
    rating:4.8,
    reviews:442,
    discount:"39% OFF",
    delivery:"FREE Delivery",
    description:"UV protected stylish sunglasses."
},

{
    id:1009,
    name:"Sports Running Shoes",
    category:"fashion",
    image:"https://i.pinimg.com/736x/50/7c/11/507c11dd5cae613163d93dc9ceb82305.jpg",
    oldPrice:4299,
    price:2699,
    rating:4.9,
    reviews:823,
    discount:"37% OFF",
    delivery:"FREE Delivery",
    description:"Lightweight running shoes with breathable mesh."
},
{
    id:1014,
    name:"Luxury Perfume",
    category:"fashion",
    image:"https://i.pinimg.com/736x/07/71/ed/0771edee4246abc5f034c3be2e739e74.jpg",
    oldPrice:4999,
    price:2999,
    rating:5.0,
    reviews:905,
    discount:"40% OFF",
    delivery:"FREE Delivery",
    description:"Long lasting premium fragrance."
},

{
id:425,
name:"Elegant Office Laptop Bag",
category:"handbags",
image:"https://i.pinimg.com/736x/23/a5/a4/23a5a47e97ab3f18db385879695c52ac.jpg",
oldPrice:3499,
price:2199,
rating:4.9,
reviews:645,
discount:"37% OFF",
delivery:"FREE Delivery",
description:"Premium office laptop bag with spacious compartments."
},
{
id:428,
name:"Premium Office Tote",
category:"handbags",
image:"https://i.pinimg.com/736x/03/51/42/0351420db07a49db481fc085a1e29c1a.jpg",
oldPrice:3799,
price:2399,
rating:5.0,
reviews:754,
discount:"37% OFF",
delivery:"FREE Delivery",
description:"Elegant office tote with premium finish."
},

{
id:429,
name:"Mini Leather Sling Bag",
category:"handbags",
image:"https://i.pinimg.com/736x/d0/7e/4a/d07e4a6746b50f0c9c127fdd77ab2243.jpg",
oldPrice:2399,
price:1499,
rating:4.8,
reviews:486,
discount:"37% OFF",
delivery:"FREE Delivery",
description:"Compact leather sling bag."
},

{
id:430,
name:"Travel Duffle Bag",
category:"handbags",
image:"https://i.pinimg.com/736x/cb/a1/ff/cba1ff71836edef0d063d1d7377abcd7.jpg",
oldPrice:4599,
price:2899,
rating:4.9,
reviews:816,
discount:"37% OFF",
delivery:"FREE Delivery",
description:"Premium duffle bag for travel."
},

{
id:431,
name:"Canvas Messenger Bag",
category:"handbags",
image:"https://i.pinimg.com/1200x/83/2a/63/832a637b7e25d9d18fc91f9b029235f4.jpg",
oldPrice:2799,
price:1699,
rating:4.8,
reviews:493,
discount:"39% OFF",
delivery:"FREE Delivery",
description:"Vintage messenger bag for daily use."
},

{
id:432,
name:"Luxury Party Clutch",
category:"handbags",
image:"https://i.pinimg.com/1200x/e6/14/8b/e6148b7b2184bdeee796430dd526eed3.jpg",
oldPrice:3299,
price:2099,
rating:4.9,
reviews:618,
discount:"36% OFF",
delivery:"FREE Delivery",
description:"Premium designer clutch."
},

{
id:433,
name:"Printed Fabric Handbag",
category:"handbags",
image:"https://i.pinimg.com/736x/a6/17/69/a6176996e272930933dae1fb53ed021d.jpg",
oldPrice:2499,
price:1499,
rating:4.8,
reviews:447,
discount:"40% OFF",
delivery:"FREE Delivery",
description:"Stylish printed fabric handbag."
},

{
id:434,
name:"Leather Office Briefcase",
category:"handbags",
image:"https://i.pinimg.com/736x/81/7b/f6/817bf6fe061dcb2daaee4d6b3afa634c.jpg",
oldPrice:5499,
price:3499,
rating:5.0,
reviews:926,
discount:"36% OFF",
delivery:"FREE Delivery",
description:"Professional leather briefcase."
},

{
id:435,
name:"Luxury Vanity Bag",
category:"handbags",
image:"https://i.pinimg.com/736x/17/b1/32/17b13255792eb247772a6d79c636660f.jpg",
oldPrice:2699,
price:1699,
rating:4.8,
reviews:458,
discount:"37% OFF",
delivery:"FREE Delivery",
description:"Premium vanity makeup bag."
},

{
id:436,
name:"Foldable Shopping Tote",
category:"handbags",
image:"https://i.pinimg.com/1200x/ae/8c/a3/ae8ca3a5e1728862aa3b7c8ff204f8c1.jpg",
oldPrice:1599,
price:899,
rating:4.7,
reviews:402,
discount:"44% OFF",
delivery:"FREE Delivery",
description:"Reusable shopping tote."
},

{
id:437,
name:"Stylish Mini Backpack",
category:"handbags",
image:"https://i.pinimg.com/736x/49/14/b0/4914b0563f90c4cce114257603c71f27.jpg",
oldPrice:3599,
price:2299,
rating:4.9,
reviews:661,
discount:"36% OFF",
delivery:"FREE Delivery",
description:"Mini backpack with trendy design."
},

{
id:438,
name:"Premium Gym Bag",
category:"handbags",
image:"https://i.pinimg.com/1200x/f6/dc/12/f6dc12a7b0f8f3e4bbbda5bbe1ac1280.jpg",
oldPrice:2999,
price:1899,
rating:4.8,
reviews:507,
discount:"37% OFF",
delivery:"FREE Delivery",
description:"Spacious gym duffle bag."
},

{
id:439,
name:"Luxury Travel Backpack",
category:"handbags",
image:"https://i.pinimg.com/736x/26/07/60/2607604553bc34f5d9283c03580038a1.jpg",
oldPrice:4999,
price:3199,
rating:5.0,
reviews:1043,
discount:"36% OFF",
delivery:"FREE Delivery",
description:"Premium travel backpack with laptop compartment."
},
{
id:524,
name:"Anniversary Memory Box",
category:"gifts",
image:"https://i.pinimg.com/1200x/67/13/be/6713befdc7ae9e9cdf013125cf320c1e.jpg",
oldPrice:2499,
price:1599,
rating:4.9,
reviews:621,
discount:"36% OFF",
delivery:"FREE Delivery",
description:"Beautiful memory box to preserve your special moments."
},

{
id:525,
name:"Premium Tea Gift Set",
category:"gifts",
image:"https://i.pinimg.com/1200x/85/ba/83/85ba8375a55780728f7db5e77d8b9e62.jpg",
oldPrice:1999,
price:1299,
rating:4.8,
reviews:485,
discount:"35% OFF",
delivery:"FREE Delivery",
description:"Luxury tea collection packed in an elegant gift box."
},

{
id:526,
name:"Luxury Spa Gift Hamper",
category:"gifts",
image:"https://i.pinimg.com/736x/d4/08/6f/d4086f757238ab9f6021f1936d7faf5e.jpg",
oldPrice:3999,
price:2599,
rating:5.0,
reviews:754,
discount:"35% OFF",
delivery:"FREE Delivery",
description:"Premium spa essentials for complete relaxation."
},

{
id:527,
name:"Personalized LED Lamp",
category:"gifts",
image:"https://i.pinimg.com/1200x/de/ec/e5/deece56ecb445f9975dfeb75aec9bea8.jpg",
oldPrice:2299,
price:1499,
rating:4.9,
reviews:543,
discount:"35% OFF",
delivery:"FREE Delivery",
description:"Customized LED lamp with engraved name."
},

{
id:528,
name:"Wooden Puzzle Gift",
category:"gifts",
image:"https://i.pinimg.com/1200x/66/88/4c/66884c959ed57f28796c458d0969a2c0.jpg",
oldPrice:1699,
price:999,
rating:4.7,
reviews:362,
discount:"41% OFF",
delivery:"FREE Delivery",
description:"Creative wooden puzzle suitable for all ages."
},

{
id:529,
name:"Ceramic Flower Vase",
category:"gifts",
image:"https://i.pinimg.com/1200x/08/da/7e/08da7e11fae45012ad93053954bb5964.jpg",
oldPrice:1899,
price:1199,
rating:4.8,
reviews:427,
discount:"37% OFF",
delivery:"FREE Delivery",
description:"Elegant ceramic flower vase for home decoration."
},

{
id:530,
name:"Handmade Dream Catcher",
category:"gifts",
image:"https://i.pinimg.com/1200x/28/ec/65/28ec65f646ae797fcbcc71ec03ae1a60.jpg",
oldPrice:1599,
price:999,
rating:4.8,
reviews:389,
discount:"38% OFF",
delivery:"FREE Delivery",
description:"Beautiful handmade dream catcher with premium threads."
},

{
id:531,
name:"Couple Coffee Mug Set",
category:"gifts",
image:"https://i.pinimg.com/1200x/bf/ef/43/bfef4348a50bffcbc607ec6bb35ec78a.jpg",
oldPrice:1499,
price:899,
rating:4.8,
reviews:514,
discount:"40% OFF",
delivery:"FREE Delivery",
description:"Romantic mug set for couples."
},

{
id:532,
name:"Gourmet Snack Basket",
category:"gifts",
image:"https://i.pinimg.com/1200x/ca/d4/89/cad489ca004ee8da48122179b56b9f0e.jpg",
oldPrice:2799,
price:1799,
rating:4.9,
reviews:688,
discount:"36% OFF",
delivery:"FREE Delivery",
description:"Premium snack basket filled with delicious treats."
},

{
id:533,
name:"Premium Journal Set",
category:"gifts",

image:"https://i.pinimg.com/1200x/01/a9/8c/01a98cc268c57370584271b4139ff8a8.jpg",
oldPrice:1399,
price:849,
rating:4.7,
reviews:345,
discount:"39% OFF",
delivery:"FREE Delivery",
description:"Luxury journal with premium notebook and pen."
},

{
id:534,
name:"Luxury Desk Organizer",
category:"gifts",
image:"https://i.pinimg.com/736x/08/84/6e/08846e2e316fa9989d809e5243401c64.jpg",
oldPrice:2399,
price:1499,
rating:4.8,
reviews:456,
discount:"38% OFF",
delivery:"FREE Delivery",
description:"Elegant wooden desk organizer."
},

{
id:535,
name:"Crystal Table Clock",
category:"gifts",
image:"https://i.pinimg.com/736x/bb/39/7b/bb397b9bfcacd204a391229531d84ce2.jpg",
oldPrice:3299,
price:2099,
rating:4.9,
reviews:617,
discount:"36% OFF",
delivery:"FREE Delivery",
description:"Premium crystal clock for home and office."
},

{
id:536,
name:"Customized Cushion",
category:"gifts",
image:"https://i.pinimg.com/1200x/9e/f0/15/9ef015197da44de5260137b4d6261071.jpg",
oldPrice:1299,
price:799,
rating:4.8,
reviews:501,
discount:"38% OFF",
delivery:"FREE Delivery",
description:"Personalized photo cushion."
},

{
id:537,
name:"Decorative Table Lamp",
category:"gifts",
image:"https://i.pinimg.com/736x/1f/1c/55/1f1c55334d7704449e43d340ffb15cfa.jpg",
oldPrice:2499,
price:1599,
rating:4.8,
reviews:483,
discount:"36% OFF",
delivery:"FREE Delivery",
description:"Modern decorative table lamp."
},

{
id:538,
name:"Festival Celebration Box",
category:"gifts",
image:"https://i.pinimg.com/736x/9a/4b/6c/9a4b6c25314745d2cf4e6b7d5ae18e64.jpg",
oldPrice:3599,
price:2399,
rating:5.0,
reviews:796,
discount:"33% OFF",
delivery:"FREE Delivery",
description:"Luxury festive celebration gift box."
},
{
id:325,
name:"Abstract Canvas Painting Set",
category:"walldecor",
image:"https://i.pinimg.com/736x/52/cf/a9/52cfa96121ce5235ef5ab0065823e44e.jpg",
oldPrice:3499,
price:2299,
rating:4.9,
reviews:648,
discount:"34% OFF",
delivery:"FREE Delivery",
description:"Premium abstract canvas painting set for modern interiors."
},

{
id:326,
name:"3D Metal Wall Art",
category:"walldecor",
image:"https://i.pinimg.com/736x/2b/64/93/2b649323ab6536b5416947ab6fcb364f.jpg",
oldPrice:4999,
price:3299,
rating:5.0,
reviews:845,
discount:"34% OFF",
delivery:"FREE Delivery",
description:"Luxury handcrafted 3D metal wall decor."
},

{
id:327,
name:"Scandinavian Wall Frame",
category:"walldecor",
image:"https://i.pinimg.com/736x/e0/f4/4f/e0f44f90f9cad54eb01a7084bd9a573e.jpg",
oldPrice:2699,
price:1699,
rating:4.8,
reviews:521,
discount:"37% OFF",
delivery:"FREE Delivery",
description:"Minimal Scandinavian wall frame."
},

{
id:328,
name:"Mountain Landscape Canvas",
category:"walldecor",
image:"https://i.pinimg.com/1200x/ef/1f/a6/ef1fa615bb6c2503a3efa6e46d333799.jpg",
oldPrice:3899,
price:2499,
rating:4.9,
reviews:617,
discount:"36% OFF",
delivery:"FREE Delivery",
description:"Nature-inspired mountain landscape artwork."
},

{
id:329,
name:"Botanical Wall Prints",
category:"walldecor",
image:"https://i.pinimg.com/736x/04/83/ac/0483acda94d15cfdef6f58970068dc92.jpg",
oldPrice:2499,
price:1499,
rating:4.8,
reviews:471,
discount:"40% OFF",
delivery:"FREE Delivery",
description:"Elegant botanical print collection."
},

{
id:330,
name:"Golden Leaf Wall Decor",
category:"walldecor",
image:"https://i.pinimg.com/736x/3f/73/fc/3f73fce00c8aa8d7450b66e27d789ebc.jpg",
oldPrice:4299,
price:2799,
rating:5.0,
reviews:706,
discount:"35% OFF",
delivery:"FREE Delivery",
description:"Luxury golden leaf metal wall art."
},

{
id:331,
name:"Minimal Line Art Set",
category:"walldecor",
image:"https://i.pinimg.com/1200x/b0/50/91/b05091742e8a133d97db019e21237f01.jpg",
oldPrice:2199,
price:1399,
rating:4.8,
reviews:438,
discount:"36% OFF",
delivery:"FREE Delivery",
description:"Modern line art frame collection."
},

{
id:332,
name:"Luxury Mirror Wall Panel",
category:"walldecor",
image:"https://i.pinimg.com/736x/fa/5a/fc/fa5afc48f0dff636846299e213bc554e.jpg",
oldPrice:5999,
price:3999,
rating:5.0,
reviews:918,
discount:"33% OFF",
delivery:"FREE Delivery",
description:"Premium decorative mirror wall panel."
},

{
id:333,
name:"Floating Wooden Shelf",
category:"walldecor",
image:"https://i.pinimg.com/736x/9e/8a/c4/9e8ac4aa38907760d9f04b54ee70ab55.jpg",
oldPrice:1999,
price:1299,
rating:4.7,
reviews:369,
discount:"35% OFF",
delivery:"FREE Delivery",
description:"Modern floating wall shelf."
},

{
id:334,
name:"Vintage World Map Frame",
category:"walldecor",
image:"https://i.pinimg.com/1200x/73/94/e2/7394e2df2bbe1cddc62b55e900d300f1.jpg",
oldPrice:3299,
price:2099,
rating:4.9,
reviews:594,
discount:"36% OFF",
delivery:"FREE Delivery",
description:"Vintage world map wall frame."
},

{
id:335,
name:"Modern Wall Clock Decor",
category:"walldecor",
image:"https://i.pinimg.com/1200x/de/08/d7/de08d7a6dadd72e25d6e7b788092f86e.jpg",
oldPrice:2899,
price:1899,
rating:4.8,
reviews:486,
discount:"34% OFF",
delivery:"FREE Delivery",
description:"Premium decorative wall clock."
},

{
id:336,
name:"Hexagon Wall Shelf Set",
category:"walldecor",
image:"https://i.pinimg.com/736x/35/49/f3/3549f3d7f88f0a2db9a9f469d2ca1de9.jpg",
oldPrice:3599,
price:2299,
rating:4.9,
reviews:572,
discount:"36% OFF",
delivery:"FREE Delivery",
description:"Wooden hexagon shelf set."
},

{
id:337,
name:"Black Metal Wall Sculpture",
category:"walldecor",
image:"https://i.pinimg.com/736x/c9/2c/2f/c92c2f16ce864f101c18c860a09aeb09.jpg",
oldPrice:5499,
price:3599,
rating:5.0,
reviews:873,
discount:"35% OFF",
delivery:"FREE Delivery",
description:"Elegant black metal wall sculpture."
},

{
id:338,
name:"Geometric Canvas Collection",
category:"walldecor",
image:"https://i.pinimg.com/736x/0d/69/c3/0d69c37956c1e3dc63b8104d238f8cb0.jpg",
oldPrice:3199,
price:1999,
rating:4.8,
reviews:516,
discount:"37% OFF",
delivery:"FREE Delivery",
description:"Premium geometric canvas artwork."
},

{
id:339,
name:"Luxury LED Wall Frame",
category:"walldecor",
image:"https://i.pinimg.com/736x/43/31/17/43311785bf872934227354119ab114ed.jpg",
oldPrice:6299,
price:4299,
rating:5.0,
reviews:1015,
discount:"32% OFF",
delivery:"FREE Delivery",
description:"LED illuminated luxury wall frame for modern homes."
},
];
const arrivalContainer = document.getElementById("productContainer");

if(arrivalContainer){

const arrivalParams = new URLSearchParams(window.location.search);

const category = arrivalParams.get("category");

console.log(window.location.href);
console.log("Category:", category);

const title = document.getElementById("categoryTitle");

title.innerHTML = category;

console.log("Selected Category:", category);
console.log("First Product:", newArrivals[0]);

let filteredProducts = newArrivals.filter(product =>
    product.category === category
);

if(filteredProducts.length > 0){

filteredProducts.forEach(product=>{

arrivalContainer.innerHTML += `

<div class="product-card">


<div class="discount-badge">
${product.discount || "New Arrival"}
</div>



<img src="${product.image}" 
class="product-image"
onclick="viewProduct(${product.id})">



<h3 onclick="viewProduct(${product.id})">
${product.name}
</h3>



<p class="description">
${product.description}
</p>




<div class="rating">

⭐ ${product.rating}

<span>
(${product.reviews} Reviews)
</span>

</div>





<div class="price-section">


<span class="new-price">
₹${product.price}
</span>


<del>
₹${product.oldPrice}
</del>


<span class="offer">
${product.discount}
</span>


</div>





<p class="delivery">
🚚 ${product.delivery}
</p>





<div class="button-group">


<button onclick="addWishlist(${product.id})">

❤️ Wishlist

</button>



<button onclick="addCart(${product.id})">

🛒 Add Cart

</button>



<button onclick="buyNow(${product.id})">

⚡ Buy Now

</button>



</div>



</div>

`;
});
}

else{

arrivalContainer.innerHTML =
"<h2>No Products Found</h2>";
}

}
function viewProduct(id){

    window.location.href =
    "product.html?id=" + id;

}


function buyNow(id){

    let product = newArrivals.find(
        item => item.id === id
    );

    localStorage.setItem(
        "buyNowProduct",
        JSON.stringify(product)
    );

    window.location.href="checkout.html";

}
// ================= GET PRODUCT =================

function getArrivalProductById(id){

    let product = newArrivals.find(
        item => item.id === id
    );

    return product;

}



// ================= ADD CART =================

function addCart(id){

    let product = getArrivalProductById(id);

    if(!product) return;


    let cart = JSON.parse(
        localStorage.getItem("cart")
    ) || [];


    let existing = cart.find(
        item => item.id === id
    );


    if(existing){

        existing.quantity++;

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


    alert("🛒 Product Added to Cart");

}




// ================= WISHLIST =================

function addWishlist(id){

    let product = getArrivalProductById(id);

    if(!product) return;


    let wishlist = JSON.parse(
        localStorage.getItem("wishlist")
    ) || [];


    let existing = wishlist.find(
        item => item.id === id
    );


    if(existing){

        alert("❤️ Already in Wishlist");
        return;

    }


    wishlist.push(product);


    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );


    alert("❤️ Added to Wishlist");

}
function buyNow(id){

    let product = newArrivals.find(
        item => item.id === id
    );

    localStorage.setItem(
        "buyNowProduct",
        JSON.stringify(product)
    );

    window.location.href="checkout.html";

}