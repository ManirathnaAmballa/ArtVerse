let loggedIn = localStorage.getItem("loggedIn");
let username = localStorage.getItem("loggedUser");

let userSection = document.getElementById("userSection");


if(loggedIn === "true" && userSection){

    userSection.innerHTML = `
        <span>${username}</span>
        <a href="#" onclick="logout()">Logout</a>
    `;

}
function logout(){

    localStorage.removeItem("loggedIn");
    localStorage.removeItem("loggedUser");
    localStorage.removeItem("currentUser");

    alert("Logged Out Successfully!");

    window.location.href="login.html";

}
function updateCartCount(){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = 0;
    cart.forEach(product => {
        count += Number(product.quantity) || 1;
    });
    let cartCount = document.getElementById("cartCount");
    if(cartCount){
        cartCount.innerText = count;
    }
}
window.addEventListener("load", updateCartCount);


  function openCategory(category){
    window.location.href = "categoryproducts.html?category=" + encodeURIComponent(category);
}
function openProduct(product){
    window.location.href = "product.html?product=" + product;
}

// ================= SEARCH SUGGESTIONS =================
// ================= SEARCH SYSTEM =================

let allSearchProducts = [];


// BEST SELLERS

if(typeof bestSellers !== "undefined"){

    Object.values(bestSellers).forEach(category=>{

        category.forEach(product=>{

            allSearchProducts.push(product);

        });

    });

}


// NEW ARRIVALS

if(typeof newArrivals !== "undefined"){

    newArrivals.forEach(product=>{

        allSearchProducts.push(product);

    });

}


// PRODUCTS

if(typeof products !== "undefined"){

    if(Array.isArray(products)){

        products.forEach(product=>{

            allSearchProducts.push(product);

        });

    }

    else{

        Object.values(products).forEach(category=>{

            category.forEach(product=>{

                allSearchProducts.push(product);

            });

        });

    }

}




// SHOW SUGGESTIONS

function showSuggestions(){

    let input =
    document.getElementById("searchInput")
    .value
    .toLowerCase()
    .trim();


    let suggestionBox =
    document.getElementById("suggestionBox");


    suggestionBox.innerHTML="";


    if(input===""){
        return;
    }


    let result = allSearchProducts.filter(product=>{


        return product.name
        .toLowerCase()
        .includes(input);


    });



    result.slice(0,5).forEach(product=>{


        suggestionBox.innerHTML += `

        <div class="suggestion-item"
        onclick="openSearchProduct(${product.id})">

        ${product.name}

        </div>

        `;


    });


}




function openSearchProduct(id){

    window.location.href =
    "product.html?product="+id;

}




function searchProduct(){

    let input =
    document.getElementById("searchInput")
    .value
    .toLowerCase()
    .trim();

    if(input === ""){
        alert("Please enter product name");
        return;
    }

    let product = allSearchProducts.find(item=>{


        return item.name
        .toLowerCase()
        .includes(input);


    });



    if(product){

        window.location.href =
        "product.html?product="+product.id;

    }

    else{

        alert("Product not found!");

    }

}


