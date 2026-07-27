let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

let wishlistItems = document.getElementById("wishlistContainer");

function displayWishlist() {

    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {

        wishlistItems.innerHTML = `
            <h2>Your Wishlist is Empty ❤️</h2>
            <p>Add your favourite products to see them here.</p>
        `;

        return;
    }

    wishlist.forEach((product, index) => {

        let item = document.createElement("div");

        item.classList.add("wishlist-card");

        item.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <div class="cart-info">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <button onclick="addToCart(${index})">
                    🛒 Add to Cart
                </button>

                <button onclick="removeWishlist(${index})">
                    ❌ Remove
                </button>

            </div>

        `;

        wishlistItems.appendChild(item);

    });

}

function addToCart(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let product = wishlist[index];

    let existing = cart.find(item => item.id === product.id);

    if (existing) {

        existing.quantity = (existing.quantity || 1) + 1;

    } else {

        product.quantity = 1;

        cart.push(product);

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to Cart 🛒");

}

function removeWishlist(index) {

    wishlist.splice(index, 1);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    displayWishlist();

}

displayWishlist();
function addWishlist(id){

    let wishlist = JSON.parse(
        localStorage.getItem("wishlist")
    ) || [];


    let product = newArrivals.find(
        product => product.id == id
    );


    if(product){

        wishlist.push(product);


        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );


        alert("Added to Wishlist ❤️");

    }

}