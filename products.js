const products = [

{
id:1,
name:"Samsung Galaxy S25",
category:"Phone",
type:"best",
price:"₹79999",
rating:4.8,
image:"images/mobile1.jpg",
description:"Samsung flagship smartphone with AI features and powerful performance."
},

{
id:2,
name:"iPhone 16",
category:"Phone",
type:"best",
price:"₹89999",
rating:4.9,
image:"images/mobile2.jpg",
description:"Apple iPhone with A18 chip and advanced camera."
},

{
id:3,
name:"OnePlus 13",
category:"Phone",
type:"best",
price:"₹64999",
rating:4.7,
image:"images/mobile3.jpg",
description:"Fast flagship smartphone with powerful processor."
},

{
id:4,
name:"Google Pixel 10",
category:"Phone",
type:"best",
price:"₹74999",
rating:4.6,
image:"images/mobile4.jpg",
description:"Google Pixel with excellent camera experience."
},


{
id:5,
name:"Nothing Phone 3",
category:"Phone",
type:"best",
price:"₹45999",
rating:4.5,
image:"images/mobile5.jpg",
description:"Premium transparent design smartphone."
},


{
id:6,
name:"Latest Fashion Wear",
category:"Fashion",
type:"new",
price:"₹1300",
rating:4.4,
image:"images/cloth2.jpg",
description:"Trendy latest fashion collection."
},


{
id:7,
name:"HandBag",
category:"Handmade Bags",
type:"new",
price:"₹2500",
rating:4.6,
image:"images/bag2.jpg",
description:"Stylish handmade handbag."
},


{
id:8,
name:"Customized Gift",
category:"Gift Items",
type:"new",
price:"₹700",
rating:4.3,
image:"images/gift2.jpg",
description:"Beautiful customized gifts."
},


{
id:9,
name:"Modern Wall Decor",
category:"Wall Art",
type:"new",
price:"₹1500",
rating:4.7,
image:"images/wall1.jpg",
description:"Modern wall decoration for home."
}

];





let productParams =
new URLSearchParams(window.location.search);


let type =
productParams.get("type");



let currentProducts =
type 
? products.filter(p=>p.type===type)
: products;



let productsContainer;

document.addEventListener("DOMContentLoaded", ()=>{

    productsContainer =
    document.getElementById("productsContainer");


    if(productsContainer){
        displayProducts(currentProducts);
    }

});





// DISPLAY PRODUCTS


function displayProducts(list){


productsContainer.innerHTML="";



if(list.length===0){


productsContainer.innerHTML=`

<h2>
😔 No Products Found
</h2>

`;

return;

}



list.forEach(product=>{


productsContainer.innerHTML += `


<div class="product-card">


<img src="${product.image}">


<h3>
${product.name}
</h3>


<p>
${product.price}
</p>


<p>
⭐ ${product.rating}
</p>


<button onclick="viewProduct(${product.id})">

View Details

</button>



</div>


`;


});


}









// SEARCH FUNCTION


function searchProducts(){



let value =
document.getElementById("searchInput")
.value
.toLowerCase()
.trim();



let result =
currentProducts.filter(product=>

product.name
.toLowerCase()
.includes(value)

);



displayProducts(result);


}








// FILTER FUNCTION


function applyFilters(){



let category =
document.getElementById("categoryFilter")
.value;



let min =
Number(document.getElementById("minPrice").value)
||0;



let max =
Number(document.getElementById("maxPrice").value)
||Infinity;



let sort =
document.getElementById("sortFilter")
.value;





let result =
currentProducts.filter(product=>{


let price =
Number(
product.price.replace("₹","")
);



return (

(category==="All" ||
product.category===category)

&&

price>=min

&&

price<=max

);


});






// SORT


if(sort==="low"){


result.sort((a,b)=>

Number(a.price.replace("₹",""))
-
Number(b.price.replace("₹",""))

);


}



else if(sort==="high"){


result.sort((a,b)=>

Number(b.price.replace("₹",""))
-
Number(a.price.replace("₹",""))

);


}



else if(sort==="rating"){


result.sort((a,b)=>

b.rating-a.rating

);


}




displayProducts(result);


}








// PRODUCT DETAILS


function viewProduct(id){


window.location.href =
"product.html?id="+id;


}