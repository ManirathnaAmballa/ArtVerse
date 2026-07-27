// Category Products Data

const products = {

    "Wall Art": [

        {
            id: 1,
            name: "Modern Wall Painting",
            image: "https://tse4.mm.bing.net/th/id/OIP.ANyEvkDVDi55VTZ1332eTQHaEK?r=0&pid=Api&P=0&h=180",
            oldPrice: 599,
            price: 299,
            rating: 4.8,
            reviews: 245,
            discount: "50% OFF",
            delivery: "FREE Delivery",
            description: "Beautiful handmade wall decoration."
        },

        {
            id: 2,
            name: "Minimalist Canvas Painting",
            image: "https://images.unsplash.com/photo-1655757492082-67c89e25cd03?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHdhbGwlMjBhcnQlMjBwYWludGluZ3N8ZW58MHx8MHx8fDA%3D",
            oldPrice: 999,
            price: 549,
            rating: 4.7,
            reviews: 186,
            discount: "45% OFF",
            delivery: "FREE Delivery",
            description: "Minimalist canvas painting perfect for modern interiors."
        },

        {
            id: 3,
            name: "Classic Wall Painting",
            image: "https://images.unsplash.com/photo-1615184697985-c9bde1b07da7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2FsbCUyMHBhaW50aW5nc3xlbnwwfHwwfHx8MA%3D%3D",
            oldPrice: 1199,
            price: 699,
            rating: 4.9,
            reviews: 324,
            discount: "42% OFF",
            delivery: "FREE Delivery",
            description: "Elegant handcrafted wall painting with timeless design."
        },
        {
        id: 4,
        name: "Creative Abstract Art",
        image: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YXJ0fGVufDB8fDB8fHww",
        oldPrice: 899,
        price: 499,
        rating: 4.6,
        reviews: 142,
        discount: "44% OFF",
        delivery: "FREE Delivery",
        description: "Creative abstract artwork to enhance your living space."
    },

    {
        id: 5,
        name: "Luxury Premium Canvas",
        image: "https://plus.unsplash.com/premium_photo-1675813863340-b7e84c4a1fb0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGFydHxlbnwwfHwwfHx8MA%3D%3D",
        oldPrice: 1499,
        price: 899,
        rating: 4.9,
        reviews: 411,
        discount: "40% OFF",
        delivery: "FREE Delivery",
        description: "Premium luxury canvas artwork with stunning detailing."
    },

    {
        id: 6,
        name: "Nature Inspired Art",
        image: "https://images.unsplash.com/photo-1577084381380-3b9ea4153664?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGFydHxlbnwwfHwwfHx8MA%3D%3D",
        oldPrice: 1299,
        price: 749,
        rating: 4.8,
        reviews: 256,
        discount: "42% OFF",
        delivery: "FREE Delivery",
        description: "Nature-inspired wall art with vibrant colors and premium finish."
    },

    {
        id: 7,
        name: "Modern Artistic Frame",
        image: "https://plus.unsplash.com/premium_photo-1674489156290-acc8b73e8aad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8",
        oldPrice: 1099,
        price: 649,
        rating: 4.7,
        reviews: 208,
        discount: "41% OFF",
        delivery: "FREE Delivery",
        description: "Stylish framed artwork suitable for office and home décor."
    },

    {
        id: 8,
        name: "Luxury Modern Painting",
        image: "https://plus.unsplash.com/premium_photo-1664013263421-91e3a8101259?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG1vZGVybiUyMGFydHxlbnwwfHwwfHx8MA%3D%3D",
        oldPrice: 1699,
        price: 999,
        rating: 5.0,
        reviews: 520,
        discount: "41% OFF",
        delivery: "FREE Delivery",
        description: "Luxury modern painting crafted for premium home decoration."
    },

    {
        id: 9,
        name: "Contemporary Wall Canvas",
        image: "https://images.unsplash.com/photo-1573221566340-81bdde00e00b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1vZGVybiUyMGFydHxlbnwwfHwwfHx8MA%3D%3D",
        oldPrice: 899,
        price: 549,
        rating: 4.6,
        reviews: 178,
        discount: "39% OFF",
        delivery: "FREE Delivery",
        description: "Contemporary wall canvas that adds elegance to any room."
    },

    {
        id: 10,
        name: "Royal Decorative Wall Art",
        image: "https://i.pinimg.com/736x/c2/74/34/c274340b937180ddf0cdaa42a3b22707.jpg",
        oldPrice: 1999,
        price: 1199,
        rating: 4.9,
        reviews: 615,
        discount: "40% OFF",
        delivery: "FREE Delivery",
        description: "Royal decorative wall art with premium quality finish."
    },
    {
    id: 11,
    name: "Elegant Modern Wall Art",
    image: "https://images.unsplash.com/photo-1699465301322-362016624dd7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d2FsbCUyMGFydHxlbnwwfHwwfHx8MA%3D%3D",
    oldPrice: 1599,
    price: 899,
    rating: 4.8,
    reviews: 278,
    discount: "44% OFF",
    delivery: "FREE Delivery",
    description: "Elegant modern wall art with a premium finish, perfect for enhancing your living room, bedroom, or office décor."
},
{
    id: 12,
    name: "Vintage Wooden Wall Art",
    image: "https://images.unsplash.com/photo-1560845933-81f55e88c08c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE4fHx8ZW58MHx8fHx8",
    oldPrice: 1799,
    price: 999,
    rating: 4.9,
    reviews: 356,
    discount: "44% OFF",
    delivery: "FREE Delivery",
    description: "Premium vintage wooden wall art with elegant craftsmanship, perfect for adding a classic touch to your home or office."
},

  {
    id: 13,
    name: "Colorful Abstract Painting",
    image: "https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFpbnRpbmd8ZW58MHx8MHx8fDA%3D",
    oldPrice: 1899,
    price: 1099,
    rating: 4.9,
    reviews: 432,
    discount: "42% OFF",
    delivery: "FREE Delivery",
    description: "A vibrant abstract painting featuring rich colors and artistic details, ideal for modern homes, offices, and creative interiors."
},
 {
    id: 14,
    name: "Traditional Tibetan Wall Painting",
    image: "https://media.istockphoto.com/id/182894642/photo/worn-tibetan-painting.webp?a=1&b=1&s=612x612&w=0&k=20&c=n9YWyrLGo-bM-DcgP8pVpsIFUtZC2o2ukOEAR56-9Vg=",
    oldPrice: 2199,
    price: 1299,
    rating: 4.8,
    reviews: 294,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Beautiful traditional Tibetan wall painting featuring rich cultural artwork and handcrafted details, perfect for elegant home décor."
},
{
    id: 15,
    name: "Modern Color Splash Painting",
    image: "https://images.unsplash.com/photo-1579541814924-49fef17c5be5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fHBhaW50aW5nfGVufDB8fDB8fHww",
    oldPrice: 2499,
    price: 1499,
    rating: 4.9,
    reviews: 487,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "A vibrant modern color splash painting with premium artistic design, perfect for living rooms, offices, and contemporary interiors."
},
{
    id: 16,
    name: "Elegant Floral Canvas Painting",
    image: "https://images.unsplash.com/flagged/photo-1567934150921-7632371abb32?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDZ8fHBhaW50aW5nfGVufDB8fDB8fHww",
    oldPrice: 2699,
    price: 1599,
    rating: 4.8,
    reviews: 392,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "A beautiful floral canvas painting with elegant colors and premium craftsmanship, perfect for decorating living rooms, bedrooms, and office spaces."
},
{
    id: 17,
    name: "Premium Artistic Canvas",
    image: "https://plus.unsplash.com/premium_photo-1664438942229-964e01b430be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTN8fHBhaW50aW5nfGVufDB8fDB8fHww",
    oldPrice: 2899,
    price: 1699,
    rating: 4.9,
    reviews: 468,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "A premium artistic canvas painting with elegant details and rich colors, designed to give your home or office a sophisticated modern look."
},
{
    id: 18,
    name: "Elegant Nature Landscape Painting",
    image: "https://images.unsplash.com/photo-1622542796254-5b9c46ab0d2f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTh8fHBhaW50aW5nfGVufDB8fDB8fHww",
    oldPrice: 2999,
    price: 1799,
    rating: 4.9,
    reviews: 534,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "A premium nature landscape painting with vibrant colors and elegant detailing, perfect for enhancing living rooms, bedrooms, and office interiors."
},
{
    id: 19,
    name: "Classic Handcrafted Canvas Art",
    image: "https://images.unsplash.com/photo-1594136976553-38699ae9047c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTEyfHxwYWludGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    oldPrice: 3199,
    price: 1899,
    rating: 4.8,
    reviews: 612,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "A handcrafted premium canvas painting with timeless elegance, designed to elevate the beauty of your living room, bedroom, or office décor."
},
{
    id: 20,
    name: "Premium Contemporary Wall Painting",
    image: "https://images.unsplash.com/photo-1602464729960-f95937746b68?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE5fHxwYWludGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    oldPrice: 3499,
    price: 1999,
    rating: 5.0,
    reviews: 728,
    discount: "43% OFF",
    delivery: "FREE Delivery",
    description: "A premium contemporary wall painting with elegant colors and fine artistic craftsmanship, perfect for adding a luxurious touch to your living room, bedroom, office, or gallery."
},
{
    id: 21,
    name: "Luxury Scenic Wall Painting",
    image: "https://plus.unsplash.com/premium_photo-1713009132861-4f7eefe4c631?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTUzfHxwYWludGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    oldPrice: 3699,
    price: 2199,
    rating: 4.9,
    reviews: 845,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "A luxury scenic wall painting with premium craftsmanship and vibrant colors, ideal for enhancing living rooms, bedrooms, offices, and art-inspired interiors."
},
{
    id: 22,
    name: "Premium Abstract Landscape Painting",
    image: "https://plus.unsplash.com/premium_photo-1713009134630-acda4b64f8e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTY1fHxwYWludGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    oldPrice: 3899,
    price: 2299,
    rating: 4.9,
    reviews: 912,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "A premium abstract landscape painting with rich colors and elegant detailing, designed to bring a sophisticated and artistic touch to your living room, bedroom, office, or gallery."
},
{
    id: 23,
    name: "Elegant Sunset Canvas Painting",
    image: "https://images.unsplash.com/photo-1699391468381-2dd2ae242eea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTkyfHxwYWludGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    oldPrice: 4199,
    price: 2499,
    rating: 5.0,
    reviews: 1046,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "An elegant sunset canvas painting featuring warm tones and premium artistic detailing, perfect for enhancing your living room, bedroom, office, or gallery with a luxurious look."
},
{
    id: 24,
    name: "Contemporary Abstract Canvas",
    image: "https://images.unsplash.com/photo-1579541718334-85e6075516f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjA0fHxwYWludGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    oldPrice: 4399,
    price: 2599,
    rating: 4.9,
    reviews: 1138,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "A contemporary abstract canvas featuring vibrant colors and premium craftsmanship, perfect for adding a modern and artistic touch to your living room, bedroom, office, or gallery."
},
    ],
"Jewellery" :  [

    {
        id: 108,
        name: "Elegant Gold Bridal Necklace Set",
        image: "https://i.pinimg.com/1200x/16/16/00/161600e15e6a6cf4b6ffe13c9e5d92bb.jpg",
        oldPrice: 6999,
        price: 3999,
        rating: 4.9,
        reviews: 842,
        discount: "43% OFF",
        delivery: "FREE Delivery",
        description: "Elegant gold bridal necklace set with intricate craftsmanship, perfect for weddings and festive occasions."
    },

    {
        id: 109,
        name: "Gold Plated Designer Jewellery Set",
        image: "https://amalfa.in/cdn/shop/files/Gold_plated_jewelry_set.jpg?v=1768378410&width=1000",
        oldPrice: 4999,
        price: 2799,
        rating: 4.8,
        reviews: 615,
        discount: "44% OFF",
        delivery: "FREE Delivery",
        description: "Premium gold plated jewellery set designed to add elegance to traditional and party wear."
    },

    {
        id: 110,
        name: "Gemstone Pendant Necklace",
        image: "https://amalfa.in/cdn/shop/files/Necklace_with_gemstone_pendant.jpg?v=1774521945&width=1000",
        oldPrice: 3499,
        price: 1999,
        rating: 4.7,
        reviews: 486,
        discount: "43% OFF",
        delivery: "FREE Delivery",
        description: "Beautiful gemstone pendant necklace with a stylish finish, suitable for daily wear and special occasions."
    },

    {
        id: 113,
        name: "Traditional Pearl Necklace Set",
        image: "https://i.pinimg.com/736x/0c/25/a4/0c25a43bfc379ee1d94dec103d4d0279.jpg",
        oldPrice: 5999,
        price: 3399,
        rating: 4.9,
        reviews: 721,
        discount: "43% OFF",
        delivery: "FREE Delivery",
        description: "Traditional pearl necklace set crafted with premium quality pearls for an elegant ethnic look."
    },

    {
        id: 114,
        name: "Luxury Kundan Jewellery Set",
        image: "https://i.pinimg.com/736x/95/b6/2f/95b62fde2197270dc859d4543f11ae86.jpg",
        oldPrice: 7999,
        price: 4599,
        rating: 5.0,
        reviews: 935,
        discount: "42% OFF",
        delivery: "FREE Delivery",
        description: "Luxury Kundan jewellery set featuring premium craftsmanship, ideal for weddings and grand celebrations."
    },

    {
        id: 115,
        name: "Royal Bridal Gold Jewellery",
        image: "https://i.pinimg.com/1200x/18/7f/96/187f9685fb87cae0bfa67e5e380820ee.jpg",
        oldPrice: 9999,
        price: 5799,
        rating: 5.0,
        reviews: 1248,
        discount: "42% OFF",
        delivery: "FREE Delivery",
        description: "Royal bridal gold jewellery collection with a luxurious finish, designed to enhance your bridal appearance."
    },
    {
    id: 116,
    name: "Luxury Diamond Necklace",
    image: "https://plus.unsplash.com/premium_photo-1681276170873-c6071233076e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM2fHx8ZW58MHx8fHx8",
    oldPrice: 8999,
    price: 5299,
    rating: 4.9,
    reviews: 842,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Luxury diamond necklace with premium craftsmanship, perfect for weddings, parties, and festive occasions."
},

{
    id: 117,
    name: "Elegant Gold Bracelet",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGpld2Vscnl8ZW58MHx8MHx8fDA%3D",
    oldPrice: 3999,
    price: 2399,
    rating: 4.8,
    reviews: 615,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Elegant gold bracelet designed with a modern finish for daily wear and special occasions."
},

{
    id: 118,
    name: "Premium Pearl Earrings",
    image: "https://images.unsplash.com/photo-1667066303223-f26e43c3dfb7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8",
    oldPrice: 2999,
    price: 1799,
    rating: 4.7,
    reviews: 432,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Premium pearl earrings crafted with elegant detailing to complement both traditional and western outfits."
},

{
    id: 119,
    name: "Designer Gold Jewellery Set",
    image: "https://plus.unsplash.com/premium_photo-1674255466849-b23fc5f5d3eb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGpld2Vscnl8ZW58MHx8MHx8fDA%3D",
    oldPrice: 10999,
    price: 6499,
    rating: 5.0,
    reviews: 1105,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Designer gold jewellery set with an elegant finish, ideal for bridal wear, festivals, and grand celebrations."
},
{
    id: 120,
    name: "Luxury Gold Bracelet",
    image: "https://plus.unsplash.com/premium_photo-1681276168324-a6f1958aa191?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnJhY2VsZXRzfGVufDB8fDB8fHww",
    oldPrice: 4599,
    price: 2699,
    rating: 4.9,
    reviews: 786,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Elegant luxury gold bracelet with a premium finish, designed to complement both traditional and contemporary styles."
},
{
    id: 121,
    name: "Premium Designer Jewellery Set",
    image: "https://plus.unsplash.com/premium_photo-1674255466849-b23fc5f5d3eb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDh8fHxlbnwwfHx8fHw%3D",
    oldPrice: 8999,
    price: 5299,
    rating: 4.9,
    reviews: 978,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Premium designer jewellery set crafted with elegant detailing, perfect for weddings and festive celebrations."
},

{
    id: 122,
    name: "Elegant Diamond Earrings",
    image: "https://plus.unsplash.com/premium_photo-1681276170076-d3860cc735f9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI2fHx8ZW58MHx8fHx8",
    oldPrice: 4999,
    price: 2899,
    rating: 4.8,
    reviews: 654,
    discount: "42% OFF",
    delivery: "FREE Delivery",
    description: "Elegant diamond earrings with a sparkling finish, suitable for parties and special occasions."
},

{
    id: 123,
    name: "Minimalist Gold Pendant",
    image: "https://images.unsplash.com/photo-1655255114527-d0a834d9a774?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1pbmltYWwlMjBhY2Nlc3NvcmllcyUyMGpld2VsbGVyeXxlbnwwfHwwfHx8MA%3D%3D",
    oldPrice: 2499,
    price: 1499,
    rating: 4.7,
    reviews: 431,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Minimalist gold pendant with a stylish modern design, ideal for everyday elegance."
},

{
    id: 124,
    name: "Classic Pearl Necklace",
    image: "https://images.unsplash.com/photo-1689777238298-234fd12470bf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D",
    oldPrice: 5999,
    price: 3499,
    rating: 4.8,
    reviews: 712,
    discount: "42% OFF",
    delivery: "FREE Delivery",
    description: "Classic pearl necklace featuring timeless elegance for traditional and formal occasions."
},

{
    id: 125,
    name: "Luxury Gold Bangles",
    image: "https://plus.unsplash.com/premium_photo-1681276169830-7bd1678b0c15?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI0fHx8ZW58MHx8fHx8",
    oldPrice: 6999,
    price: 4199,
    rating: 5.0,
    reviews: 1086,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Luxury gold bangles with a premium polished finish, designed to complement both festive and bridal outfits."
},
{
    id: 126,
    name: "Elegant Rose Gold Ring",
    image: "https://plus.unsplash.com/premium_photo-1740020260564-052b5b97b37e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDMyfHx8ZW58MHx8fHx8",
    oldPrice: 3299,
    price: 1899,
    rating: 4.8,
    reviews: 548,
    discount: "42% OFF",
    delivery: "FREE Delivery",
    description: "Elegant rose gold ring crafted with a premium finish, perfect for gifting and everyday elegance."
},

{
    id: 127,
    name: "Luxury Crystal Earrings",
    image: "https://plus.unsplash.com/premium_photo-1681276170092-446cd1b5b32d?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    oldPrice: 4499,
    price: 2599,
    rating: 4.9,
    reviews: 732,
    discount: "42% OFF",
    delivery: "FREE Delivery",
    description: "Luxury crystal earrings with sparkling stones and an elegant finish, ideal for parties and special occasions."
},

{
    id: 128,
    name: "Classic Gold Necklace",
    image: "https://images.unsplash.com/photo-1631965004544-1762fc696476?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fG5lY2tsYWNlfGVufDB8fDB8fHww",
    oldPrice: 7499,
    price: 4299,
    rating: 5.0,
    reviews: 1164,
    discount: "43% OFF",
    delivery: "FREE Delivery",
    description: "Classic gold necklace with timeless craftsmanship, designed to complement traditional and contemporary outfits."
},
{
    id: 129,
    name: "Elegant Silver Bracelet",
    image: "https://images.unsplash.com/photo-1623699654653-5f03c0168a6a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE3fHx8ZW58MHx8fHx8",
    oldPrice: 3499,
    price: 1999,
    rating: 4.8,
    reviews: 593,
    discount: "43% OFF",
    delivery: "FREE Delivery",
    description: "Elegant silver bracelet with a polished finish, perfect for everyday wear and special occasions."
},

{
    id: 130,
    name: "Premium Emerald Jewellery Set",
    image: "https://plus.unsplash.com/premium_photo-1708711288213-1726e476ce74?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDMyfHx8ZW58MHx8fHx8",
    oldPrice: 11999,
    price: 6999,
    rating: 5.0,
    reviews: 1387,
    discount: "42% OFF",
    delivery: "FREE Delivery",
    description: "Premium emerald jewellery set crafted with luxurious detailing, ideal for bridal and festive occasions."
},

{
    id: 131,
    name: "Minimalist Pearl Pendant",
    image: "https://images.unsplash.com/photo-1721206624492-3d05631471ea?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    oldPrice: 2799,
    price: 1599,
    rating: 4.7,
    reviews: 446,
    discount: "43% OFF",
    delivery: "FREE Delivery",
    description: "Minimalist pearl pendant with a graceful modern design, suitable for both casual and formal outfits."
},
{
    id: 132,
    name: "Classic Gold Charm Bracelet",
    image: "https://images.unsplash.com/photo-1692421098809-6cdfcfea289a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJyYWNlbGV0c3xlbnwwfHwwfHx8MA%3D%3D",
    oldPrice: 3899,
    price: 2299,
    rating: 4.8,
    reviews: 684,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Classic gold charm bracelet crafted with premium quality and elegant detailing, making it a perfect accessory for everyday wear and festive occasions."
},
{
    id: 133,
    name: "Diamond Gold Bracelet",
    image: "https://media.istockphoto.com/id/610444608/photo/gold-bracelet-with-diamonds-on-red-silk.webp?a=1&b=1&s=612x612&w=0&k=20&c=Lu9yIFq96mMz_9k9mUAmAkY_ZeXSP6THAYNBPZLxZJk=",
    oldPrice: 5999,
    price: 3499,
    rating: 4.9,
    reviews: 958,
    discount: "42% OFF",
    delivery: "FREE Delivery",
    description: "Elegant diamond-studded gold bracelet crafted with premium quality, perfect for weddings, parties, and festive occasions."
}

],
"Home Decor": [

{
    id: 201,
    name: "Modern Living Room Decor",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG9tZSUyMGRlY29yfGVufDB8fDB8fHww",
    oldPrice: 4999,
    price: 2999,
    rating: 4.9,
    reviews: 945,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Modern living room décor with elegant furniture and stylish accessories for a premium interior."
},

{
    id: 202,
    name: "Luxury Decorative Vase",
    image: "https://images.unsplash.com/photo-1643148636541-bca753f22846?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    oldPrice: 2499,
    price: 1499,
    rating: 4.8,
    reviews: 621,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Elegant decorative vase designed to enhance your living room, office, or bedroom décor."
},

{
    id: 203,
    name: "Wooden Wall Shelf",
    image: "https://tse4.mm.bing.net/th/id/OIP.TuyZifSMRusxZ5DsNPpb9AHaDu?r=0&pid=Api&P=0&h=180",
    oldPrice: 3499,
    price: 2199,
    rating: 4.7,
    reviews: 584,
    discount: "37% OFF",
    delivery: "FREE Delivery",
    description: "Premium wooden wall shelf perfect for displaying books, plants, and decorative items."
},

{
    id: 204,
    name: "Decorative Flower Pot",
    image: "https://tse2.mm.bing.net/th/id/OIP.bakx5XBqKNCtixlhxSanuwHaHa?r=0&pid=Api&P=0&h=180",
    oldPrice: 1599,
    price: 899,
    rating: 4.8,
    reviews: 473,
    discount: "44% OFF",
    delivery: "FREE Delivery",
    description: "Beautiful decorative flower pot crafted to add freshness and elegance to your home."
},
{
    id: 211,
    name: "Elegant Ceramic Flower Vase",
    image: "https://i.etsystatic.com/63616624/r/il/8f9f43/7837042181/il_510x638.7837042181_8oa7.jpg",
    oldPrice: 2499,
    price: 1499,
    rating: 4.8,
    reviews: 472,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Elegant ceramic flower vase that adds charm and sophistication to your living room."
},

{
    id: 212,
    name: "Modern Decorative Planter",
    image: "https://i.etsystatic.com/62071797/r/il/649878/8243255699/il_510x638.8243255699_crce.jpg",
    oldPrice: 1999,
    price: 1199,
    rating: 4.7,
    reviews: 398,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Beautiful decorative planter designed for modern homes and office interiors."
},

{
    id: 213,
    name: "Handcrafted Wooden Organizer",
    image: "https://i.etsystatic.com/63487286/r/il/4381fa/8131487608/il_510x638.8131487608_nsu6.jpg",
    oldPrice: 2899,
    price: 1699,
    rating: 4.9,
    reviews: 541,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Premium handcrafted wooden organizer that combines style with functionality."
},

{
    id: 214,
    name: "Luxury Table Centerpiece",
    image: "https://i.etsystatic.com/44853307/r/il/49aab7/7745041194/il_510x638.7745041194_g8om.jpg",
    oldPrice: 3199,
    price: 1899,
    rating: 4.8,
    reviews: 623,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Luxury table centerpiece perfect for dining tables, coffee tables, and home décor."
},

{
    id: 215,
    name: "Decorative Storage Basket",
    image: "https://i.etsystatic.com/62683538/r/il/e4a384/8271024633/il_510x638.8271024633_dimk.jpg",
    oldPrice: 1799,
    price: 999,
    rating: 4.6,
    reviews: 317,
    discount: "44% OFF",
    delivery: "FREE Delivery",
    description: "Stylish decorative storage basket that keeps your home neat while enhancing your décor."
},

{
    id: 216,
    name: "Classic Indoor Flower Pot",
    image: "https://tse3.mm.bing.net/th/id/OIP.eNX3abFuE0J7wk_Pr1uk8QHaJF?r=0&pid=Api&P=0&h=180",
    oldPrice: 1499,
    price: 849,
    rating: 4.7,
    reviews: 284,
    discount: "43% OFF",
    delivery: "FREE Delivery",
    description: "Classic indoor flower pot with a timeless design, perfect for living rooms, balconies, and offices."
},
{
    id: 217,
    name: "Elegant Decorative Candles",
    image: "https://images.unsplash.com/photo-1565379202806-9d35d2358807?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D",
    oldPrice: 1499,
    price: 899,
    rating: 4.8,
    reviews: 365,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Elegant decorative candles that create a warm and cozy atmosphere in your home."
},

{
    id: 218,
    name: "Luxury Glass Table Vase",
    image: "https://images.unsplash.com/photo-1545165375-149765f1b8e4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    oldPrice: 2699,
    price: 1599,
    rating: 4.9,
    reviews: 542,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Luxury glass table vase designed to add elegance and style to modern interiors."
},

{
    id: 219,
    name: "Designer Decorative Bowl",
    image: "https://images.unsplash.com/photo-1781909761985-56dc90527be0?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    oldPrice: 1899,
    price: 1099,
    rating: 4.7,
    reviews: 318,
    discount: "42% OFF",
    delivery: "FREE Delivery",
    description: "Designer decorative bowl crafted to enhance your dining table and living room décor."
},

{
    id: 220,
    name: "Cute Decorative Doll Set",
    image: "https://plus.unsplash.com/premium_photo-1683133882597-766d9b2b7174?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGN1dGUlMjBkb2xscyUyMGZvciUyMGhvbWUlMjBkZWNvcnxlbnwwfHwwfHx8MA%3D%3D",
    oldPrice: 2299,
    price: 1399,
    rating: 4.9,
    reviews: 614,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Cute handcrafted decorative doll set that brings charm and elegance to your home décor."
},

{
    id: 221,
    name: "Modern Indoor Plant Stand",
    image: "https://images.unsplash.com/photo-1628152371231-936cf45eb8f3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvbWUlMjBkZWNvcmF0aW9ufGVufDB8fDB8fHww",
    oldPrice: 2999,
    price: 1799,
    rating: 4.8,
    reviews: 486,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Modern indoor plant stand designed to bring freshness and elegance to your living space."
},

{
    id: 222,
    name: "Luxury Home Accent Decor",
    image: "https://images.unsplash.com/photo-1623244307563-f9ade3df13c0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    oldPrice: 3599,
    price: 2199,
    rating: 4.9,
    reviews: 638,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Luxury home accent décor crafted to create a stylish and sophisticated interior."
},

{
    id: 223,
    name: "Designer Wall Mirror",
    image: "https://images.unsplash.com/photo-1519961655809-34fa156820ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fGhvbWUlMjBkZWNvcmF0aW9ufGVufDB8fDB8fHww",
    oldPrice: 4299,
    price: 2599,
    rating: 4.9,
    reviews: 721,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Designer wall mirror with a premium finish"
},
{
    id: 225,
    name: "Premium Wooden Wall Shelf",
    image: "https://plus.unsplash.com/premium_photo-1683133958062-12afa652a4fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fGhvbWUlMjBkZWNvcmF0aW9ufGVufDB8fDB8fHww",
    oldPrice: 3299,
    price: 1999,
    rating: 4.9,
    reviews: 587,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Premium wooden wall shelf designed to organize and decorate your living room, bedroom, or office with elegance."
}

],
"Fashion": [

{
    id: 301,
    name: "Women's Premium Blue Jeans",
    image: "https://plus.unsplash.com/premium_photo-1689371952452-c88c72464115?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29tZW4lMjBqZWFuc3xlbnwwfHwwfHx8MA%3D%3D",
    oldPrice: 2499,
    price: 1499,
    rating: 4.8,
    reviews: 586,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Premium women's blue jeans made with soft stretch denim for all-day comfort and style."
},

{
    id: 302,
    name: "Elegant Women's Kurti",
    image: "https://i.pinimg.com/736x/23/65/69/2365692c3efc68f7849a64229c20e1e6.jpg",
    oldPrice: 1999,
    price: 1199,
    rating: 4.7,
    reviews: 438,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Elegant women's kurti with a modern ethnic design, perfect for casual and festive wear."
},

{
    id: 303,
    name: "Stylish Casual Dress",
    image: "https://i.pinimg.com/736x/48/a5/26/48a52674a850aa2f92cbd609316e1bd0.jpg",
    oldPrice: 2799,
    price: 1699,
    rating: 4.9,
    reviews: 714,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Stylish casual dress crafted from premium fabric for a trendy and comfortable look."
},

{
    id: 304,
    name: "Trendy Women's Outfit",
    image: "https://i.pinimg.com/736x/ce/0c/75/ce0c7529739a5a397ac240cea447d72e.jpg",
    oldPrice: 3299,
    price: 1999,
    rating: 4.8,
    reviews: 651,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Trendy women's outfit designed with modern fashion and premium quality for every occasion."
},

{
    id:305,
    name:"Women's Trendy Handbag",
    image:"https://tse4.mm.bing.net/th/id/OIP.Z29GpY2aVOzewcLa_GzXGwHaHa?r=0&pid=Api&P=0&h=180",
    oldPrice:2999,
    price:1799,
    rating:4.8,
    reviews:624,
    discount:"40% OFF",
    delivery:"FREE Delivery",
    description:"Stylish women's handbag with spacious compartments, perfect for daily use and special occasions."
},

{
    id:306,
    name:"Women's Elegant Party Dress",
    image:"https://tse1.mm.bing.net/th/id/OIP.R8XSNVP-5_DuIaXXmrL4xgHaLH?r=0&pid=Api&P=0&h=180",
    oldPrice:3499,
    price:2199,
    rating:4.9,
    reviews:812,
    discount:"37% OFF",
    delivery:"FREE Delivery",
    description:"Elegant party dress crafted from premium fabric, offering comfort and a fashionable look."
},
{
    id: 307,
    name: "Women's Floral Maxi Dress",
    image: "https://i.pinimg.com/736x/5e/84/50/5e8450c4fe0c0b6ba73dc6ed16d8ae17.jpg",
    oldPrice: 3299,
    price: 1999,
    rating: 4.8,
    reviews: 642,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Elegant floral maxi dress crafted from soft breathable fabric, perfect for parties and casual outings."
},

{
    id: 308,
    name: "Women's Cotton Palazzo Set",
    image: "https://i.pinimg.com/736x/ae/e5/18/aee5188b29210555444698f92db21b42.jpg",
    oldPrice: 2599,
    price: 1599,
    rating: 4.7,
    reviews: 514,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Premium cotton palazzo set offering comfort and style for daily and festive wear."
},

{
    id: 309,
    name: "Stylish Denim Jacket",
    image: "https://m.media-amazon.com/images/I/913sL+OvALL._SY741_.jpg",
    oldPrice: 3499,
    price: 2199,
    rating: 4.9,
    reviews: 731,
    discount: "37% OFF",
    delivery: "FREE Delivery",
    description: "Trendy denim jacket with premium stitching, suitable for every season."
},

{
    id: 310,
    name: "Women's Printed Saree",
    image: "https://i.pinimg.com/1200x/45/a4/3d/45a43d5eaa383cdfd3bbe51a38484e99.jpg",
    oldPrice: 2899,
    price: 1699,
    rating: 4.8,
    reviews: 689,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Beautiful printed saree with lightweight fabric and elegant traditional design."
},

{
    id: 311,
    name: "Casual Oversized T-Shirt",
    image: "https://i.pinimg.com/736x/21/97/23/2197239d02c0f61ce8e825eae6dc28ec.jpg",
    oldPrice: 1499,
    price: 899,
    rating: 4.6,
    reviews: 468,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Soft oversized cotton t-shirt designed for a stylish and relaxed everyday look."
},

{
    id: 312,
    name: "Women's Straight Fit Jeans",
    image: "https://i.pinimg.com/1200x/d5/cc/25/d5cc25033bae41054c6fa730c96b25c4.jpg",
    oldPrice: 2799,
    price: 1699,
    rating: 4.8,
    reviews: 547,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Comfortable straight-fit jeans made from premium stretch denim."
},

{
    id: 313,
    name: "Elegant Party Gown",
    image: "https://i.pinimg.com/736x/d9/f2/69/d9f269d53230946729677cbe8cdea04c.jpg",
    oldPrice: 4999,
    price: 2999,
    rating: 4.9,
    reviews: 884,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Luxury party gown designed with premium fabric for weddings and celebrations."
},

{
    id: 314,
    name: "Women's Long Shrug",
    image:"https://i.pinimg.com/736x/89/8a/f4/898af4d59ab943ea982534e4795a2f33.jpg",
    oldPrice: 1899,
    price: 1099,
    rating: 4.7,
    reviews: 396,
    discount: "42% OFF",
    delivery: "FREE Delivery",
    description: "Fashionable long shrug perfect for layering over western outfits."
},

{
    id: 315,
    name: "Premium Cotton Kurta",
    image: "https://i.pinimg.com/736x/3f/be/f9/3fbef9e22907a3ed4583fd31bd515ece.jpg",
    oldPrice: 2399,
    price: 1499,
    rating: 4.8,
    reviews: 578,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Premium cotton kurta with elegant embroidery for festive occasions."
},

{
    id: 316,
    name: "Women's Casual Hoodie",
    image: "https://i.pinimg.com/1200x/6d/06/01/6d06019a6eec01078d45d62d805ff7bc.jpg",
    oldPrice: 2699,
    price: 1599,
    rating: 4.9,
    reviews: 662,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Soft fleece hoodie offering warmth, comfort, and a trendy streetwear look."
},

{
    id: 317,
    name: "Classic Leather Jacket",
    image: "https://i.pinimg.com/1200x/a4/31/57/a431577d9d4d7acbbf1250ec6bb8f92e.jpg",
    oldPrice: 5999,
    price: 3799,
    rating: 5.0,
    reviews: 1042,
    discount: "37% OFF",
    delivery: "FREE Delivery",
    description: "Premium leather jacket with a timeless design for stylish everyday wear."
},

{
    id: 318,
    name: "Women's Designer Lehenga",
    image: "https://i.pinimg.com/736x/ec/5b/69/ec5b691dcfd7cff36f8afe213f1a14f2.jpg",
    oldPrice: 7999,
    price: 4799,
    rating: 5.0,
    reviews: 1234,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Designer lehenga featuring intricate embroidery for weddings and festivals."
},

{
    id: 319,
    name: "Trendy Co-Ord Set",
    image: "https://i.pinimg.com/736x/80/04/ee/8004ee28e846ca531813e5fa6a0546c1.jpg",
    oldPrice: 2999,
    price: 1799,
    rating: 4.8,
    reviews: 593,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Modern co-ord set designed for a fashionable and comfortable appearance."
},

{
    id: 320,
    name: "Women's Elegant Blazer",
    image: "https://i.pinimg.com/1200x/84/72/54/84725452774fe861f56fa7cece4d7b9b.jpg",
    oldPrice: 4299,
    price: 2599,
    rating: 4.9,
    reviews: 716,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Sophisticated blazer suitable for office meetings and formal occasions."
},

{
    id: 321,
    name: "Premium Winter Sweater",
    image: "https://i.pinimg.com/736x/19/49/17/1949177d03ab4613ace70185901a4857.jpg",
    oldPrice: 2499,
    price: 1499,
    rating: 4.8,
    reviews: 524,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Warm knitted sweater crafted with premium wool blend for winter comfort."
},
{
    id: 322,
    name: "Women's Embroidered Anarkali Gown",
    image: "https://i.pinimg.com/1200x/1a/66/76/1a6676aa6cae9027366de8919488df39.jpg",
    oldPrice: 5499,
    price: 3299,
    rating: 4.9,
    reviews: 856,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Beautiful embroidered Anarkali gown crafted with premium fabric, perfect for weddings and festive occasions."
},

{
    id: 323,
    name: "Stylish Women's Jumpsuit",
    image: "https://i.pinimg.com/736x/ee/aa/b5/eeaab5db3876e067a0237c78158f8dd1.jpg",
    oldPrice: 2799,
    price: 1699,
    rating: 4.8,
    reviews: 624,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Modern full-length jumpsuit designed with soft breathable fabric for a trendy and elegant look."
},

{
    id: 324,
    name: "Women's Premium Crop Top & Skirt Set",
    image: "https://i.pinimg.com/736x/d6/d8/56/d6d85665a7050c1a07393aa305c70210.jpg",
    oldPrice: 3699,
    price: 2299,
    rating: 5.0,
    reviews: 918,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Fashionable crop top and skirt set made with premium quality fabric, ideal for parties, vacations, and special occasions."
}
],
"Handmade Bags": [

{
    id: 401,
    name: "Handmade Leather Tote Bag",
    image: "https://i.pinimg.com/1200x/db/49/89/db498949f814b08ce73f05588246b400.jpg",
    oldPrice: 3499,
    price: 2199,
    rating: 4.9,
    reviews: 685,
    discount: "37% OFF",
    delivery: "FREE Delivery",
    description: "Premium handmade leather tote bag with spacious compartments, perfect for work and travel."
},

{
    id: 402,
    name: "Woven Cotton Shoulder Bag",
    image: "https://i.pinimg.com/1200x/08/68/69/086869b8204f91148223a3939ea41176.jpg",
    oldPrice: 2299,
    price: 1399,
    rating: 4.8,
    reviews: 542,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Soft woven cotton shoulder bag crafted for everyday comfort and elegant style."
},

{
    id: 403,
    name: "Boho Fringe Handbag",
    image: "https://i.pinimg.com/1200x/45/8c/24/458c24f5f41631ddf846c2b7dcded803.jpg",
    oldPrice: 2699,
    price: 1699,
    rating: 4.8,
    reviews: 438,
    discount: "37% OFF",
    delivery: "FREE Delivery",
    description: "Bohemian fringe handbag designed to add a trendy touch to your casual outfits."
},

{
    id: 404,
    name: "Handmade Jute Shopping Bag",
    image: "https://i.pinimg.com/1200x/71/b8/dc/71b8dc80591735adf46e7b7509122b34.jpg",
    oldPrice: 1599,
    price: 899,
    rating: 4.7,
    reviews: 391,
    discount: "44% OFF",
    delivery: "FREE Delivery",
    description: "Eco-friendly handmade jute shopping bag that's stylish, durable, and reusable."
},

{
    id: 405,
    name: "Floral Embroidered Sling Bag",
    image: "https://i.pinimg.com/1200x/63/3d/17/633d1751b27d07789ab14c25f0124297.jpg",
    oldPrice: 2499,
    price: 1499,
    rating: 4.9,
    reviews: 612,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Elegant floral embroidered sling bag crafted with beautiful handmade detailing."
},

{
    id: 406,
    name: "Premium Canvas Tote Bag",
    image: "https://i.pinimg.com/736x/8c/b0/f6/8cb0f6b25a0509760518c4b220ae4e47.jpg",
    oldPrice: 1999,
    price: 1199,
    rating: 4.8,
    reviews: 506,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Premium canvas tote bag designed for shopping, office, and daily use."
},

{
    id: 407,
    name: "Traditional Potli Bag",
    image: "https://i.pinimg.com/736x/31/8c/26/318c26567d856cd7e8f03cc2bdb69c7f.jpg",
    oldPrice: 1799,
    price: 1099,
    rating: 4.8,
    reviews: 458,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Traditional handcrafted potli bag perfect for weddings and festive occasions."
},

{
    id: 408,
    name: "Elegant Macrame Handbag",
    image: "https://i.pinimg.com/736x/d9/41/ff/d941ff0b367eb72ac1608e19484f7197.jpg",
    oldPrice: 2899,
    price: 1799,
    rating: 4.9,
    reviews: 647,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Beautiful handmade macrame handbag with premium knot detailing."
},

{
    id: 409,
    name: "Vintage Leather Crossbody Bag",
    image: "https://i.pinimg.com/1200x/7d/19/56/7d195602d4cf7b85ff265fedfaf52edd.jpg",
    oldPrice: 3799,
    price: 2399,
    rating: 4.9,
    reviews: 704,
    discount: "37% OFF",
    delivery: "FREE Delivery",
    description: "Vintage leather crossbody bag combining elegance with everyday functionality."
},

{
    id: 410,
    name: "Crochet Shoulder Bag",
    image: "https://i.pinimg.com/736x/19/d0/86/19d08640fb9c24aecc3f33c25fbf2b1d.jpg",
    oldPrice: 2399,
    price: 1499,
    rating: 4.8,
    reviews: 517,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Handmade crochet shoulder bag crafted with premium cotton yarn."
},

{
    id: 411,
    name: "Ethnic Mirror Work Handbag",
    image: "https://i.pinimg.com/1200x/07/6e/91/076e9124c04c3dc1dddacf92b712b66d.jpg",
    oldPrice: 2999,
    price: 1899,
    rating: 4.9,
    reviews: 658,
    discount: "37% OFF",
    delivery: "FREE Delivery",
    description: "Ethnic mirror work handbag featuring vibrant handcrafted embroidery."
},

{
    id: 412,
    name: "Designer Beaded Clutch",
    image: "https://i.pinimg.com/1200x/6a/34/92/6a34929dd61e23c2a10ed5654cec7637.jpg",
    oldPrice: 3299,
    price: 2099,
    rating: 5.0,
    reviews: 781,
    discount: "36% OFF",
    delivery: "FREE Delivery",
    description: "Luxury designer beaded clutch perfect for parties and evening events."
},

{
    id: 413,
    name: "Handmade Bamboo Handbag",
    image: "https://i.pinimg.com/736x/51/a1/a8/51a1a88c6722b15f8da49a82ad14d201.jpg",
    oldPrice: 2899,
    price: 1799,
    rating: 4.8,
    reviews: 492,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Unique handmade bamboo handbag offering eco-friendly fashion."
},

{
    id: 414,
    name: "Quilted Fabric Tote Bag",
    image: "https://i.pinimg.com/1200x/98/9e/80/989e807212a61f287a7e243745185ef1.jpg",
    oldPrice: 2199,
    price: 1299,
    rating: 4.7,
    reviews: 411,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Soft quilted tote bag designed for everyday shopping and travel."
},

{
    id: 415,
    name: "Artisan Patchwork Handbag",
    image: "https://i.pinimg.com/736x/a5/5e/45/a55e45de03338a0d3a8abd90379ad803.jpg",
    oldPrice: 2799,
    price: 1699,
    rating: 4.8,
    reviews: 539,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Beautiful artisan patchwork handbag crafted with colorful handmade fabrics."
},

{
    id: 416,
    name: "Stylish Straw Beach Bag",
    image: "https://i.pinimg.com/736x/a7/8c/40/a78c40234f0b3a8dd64239011657fd9d.jpg",
    oldPrice: 2599,
    price: 1599,
    rating: 4.8,
    reviews: 465,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Lightweight straw beach bag perfect for vacations and summer outings."
},

{
    id: 417,
    name: "Handwoven Picnic Basket Bag",
    image: "https://i.pinimg.com/1200x/e3/04/87/e30487885024737ae50e8c4adb451c5b.jpg",
    oldPrice: 3499,
    price: 2199,
    rating: 4.9,
    reviews: 602,
    discount: "37% OFF",
    delivery: "FREE Delivery",
    description: "Handwoven basket bag combining rustic charm with practical storage."
},

{
    id: 418,
    name: "Premium Linen Handbag",
    image: "https://i.pinimg.com/736x/0f/89/3e/0f893ee70fed8100a3a31db2b7852f5a.jpg",
    oldPrice: 2299,
    price: 1399,
    rating: 4.8,
    reviews: 478,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Elegant linen handbag crafted for daily use with a modern minimalist design."
},

{
    id: 419,
    name: "Rope Handle Tote Bag",
    image: "https://i.pinimg.com/1200x/0a/d9/e2/0ad9e25f982bb7e4162f7ff31e0450f7.jpg",
    oldPrice: 2699,
    price: 1699,
    rating: 4.8,
    reviews: 524,
    discount: "37% OFF",
    delivery: "FREE Delivery",
    description: "Stylish tote bag featuring strong rope handles and premium fabric construction."
},

{
    id: 420,
    name: "Luxury Evening Clutch",
    image: "https://i.pinimg.com/1200x/e6/14/8b/e6148b7b2184bdeee796430dd526eed3.jpg",
    oldPrice: 3999,
    price: 2499,
    rating: 5.0,
    reviews: 836,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Luxury handcrafted evening clutch designed to complement party and wedding outfits."
},
{
    id: 421,
    name: "Handcrafted Velvet Potli Bag",
    image: "https://i.pinimg.com/736x/f6/65/53/f6655301dc5d41e9c42a94a00f7d6544.jpg",
    oldPrice: 2499,
    price: 1499,
    rating: 4.9,
    reviews: 586,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Elegant handcrafted velvet potli bag with beautiful embroidery, perfect for weddings and festive occasions."
},

{
    id: 422,
    name: "Designer Embroidered Handbag",
    image: "https://i.pinimg.com/1200x/c5/b4/0b/c5b40b0938e2b3ae14737ffe2431e126.jpg",
    oldPrice: 3299,
    price: 1999,
    rating: 4.8,
    reviews: 642,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Premium embroidered handbag featuring intricate handcrafted designs for a stylish traditional look."
},

{
    id: 423,
    name: "Luxury Quilted Crossbody Bag",
    image: "https://i.pinimg.com/736x/04/b5/c3/04b5c35084fe206e4cd2b3e60acfe044.jpg",
    oldPrice: 3899,
    price: 2399,
    rating: 5.0,
    reviews: 791,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Luxury quilted crossbody bag crafted with premium materials, offering elegance and everyday comfort."
},

{
    id: 424,
    name: "Handmade Floral Crochet Tote Bag",
    image: "https://i.pinimg.com/736x/d8/7a/13/d87a136b4a6b8afbaa42b0af205205b7.jpg",
    oldPrice: 2899,
    price: 1799,
    rating: 4.9,
    reviews: 558,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Beautiful handmade floral crochet tote bag designed with premium yarn for a unique and fashionable look."
}
],
"Gift Items": [

{
    id: 501,
    name: "Luxury Gift Hamper",
    image: "https://i.pinimg.com/736x/ec/9b/ee/ec9bee76f0a7b774a613e266abf0176f.jpg",
    oldPrice: 2999,
    price: 1799,
    rating: 4.9,
    reviews: 842,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Premium luxury gift hamper filled with elegant goodies, perfect for birthdays and special celebrations."
},

{
    id: 502,
    name: "Personalized Coffee Mug",
    image: "https://i.pinimg.com/1200x/5a/b7/3d/5ab73dfa574ba17d6e0cb8dab58d3177.jpg",
    oldPrice:799,
    price: 499,
    rating: 4.8,
    reviews: 625,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Customizable ceramic coffee mug, an ideal gift for friends, family, and loved ones."
},

{
    id: 503,
    name: "Premium Teddy Bear",
    image: "https://i.pinimg.com/1200x/13/07/63/13076353088b2bc6ac9a964800ae2ed4.jpg",
    oldPrice: 1499,
    price: 899,
    rating: 4.9,
    reviews: 731,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Soft premium teddy bear crafted with high-quality plush fabric, perfect for gifting."
},

{
    id: 504,
    name: "Decorative Photo Frame",
    image: "https://i.pinimg.com/736x/5f/c3/60/5fc360014fa4cebe5e7111f86b656247.jpg",
    oldPrice: 1299,
    price: 799,
    rating: 4.7,
    reviews: 486,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Beautiful decorative photo frame designed to preserve your precious memories."
},

{
    id: 505,
    name: "Scented Candle Gift Set",
    image: "https://i.pinimg.com/736x/5f/d0/c0/5fd0c0ec52151b33e33111f24acda202.jpg",
    oldPrice: 1699,
    price: 999,
    rating: 4.8,
    reviews: 542,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Luxury scented candle gift set that creates a relaxing and cozy atmosphere."
},

{
    id: 506,
    name: "Chocolate Gift Box",
    image: "https://i.pinimg.com/736x/1a/fa/cb/1afacbaa2d4be0c6691b7d0674293e3d.jpg",
    oldPrice: 1899,
    price: 1199,
    rating: 4.9,
    reviews: 876,
    discount: "37% OFF",
    delivery: "FREE Delivery",
    description: "Premium assorted chocolates packed beautifully for birthdays and celebrations."
},

{
    id: 507,
    name: "Artificial Flower Bouquet",
    image: "https://i.pinimg.com/736x/8f/8f/16/8f8f16c76c88b909cf9dcc4ae6699ebd.jpg",
    oldPrice: 1599,
    price: 949,
    rating: 4.8,
    reviews: 518,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Elegant artificial flower bouquet that stays beautiful forever."
},

{
    id: 508,
    name: "Personalized Name Keychain",
    image: "https://i.pinimg.com/1200x/0b/54/de/0b54de464db1bb5eaac74ef8185b0dbc.jpg",
    oldPrice: 699,
    price: 399,
    rating: 4.7,
    reviews: 463,
    discount: "43% OFF",
    delivery: "FREE Delivery",
    description: "Stylish personalized keychain customized with your favorite name."
},

{
    id: 509,
    name: "Luxury Gift Box Set",
    image: "https://i.pinimg.com/736x/ca/ba/b2/cabab209af59895b2e0e9ae1d6fde60a.jpg",
    oldPrice: 3499,
    price: 2199,
    rating: 5.0,
    reviews: 652,
    discount: "37% OFF",
    delivery: "FREE Delivery",
    description: "Luxury gift box filled with premium accessories for every special occasion."
},

{
    id: 510,
    name: "Designer Greeting Card Set",
    image: "https://i.pinimg.com/1200x/f3/21/9a/f3219aac3270265b3d995a24ce7709f7.jpg",
    oldPrice: 899,
    price: 549,
    rating: 4.6,
    reviews: 391,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Beautiful handcrafted greeting cards to express your heartfelt wishes."
},

{
    id: 511,
    name: "Crystal Showpiece",
    image: "https://i.pinimg.com/736x/49/86/2f/49862fccfb460f2391e9b3abda98fbf5.jpg",
    oldPrice: 499,
    price: 1499,
    rating: 4.9,
    reviews: 604,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Elegant crystal showpiece that adds beauty to any home or office."
},

{
    id: 512,
    name: "Wooden Music Box",
    image: "https://i.pinimg.com/736x/65/9e/a1/659ea1332dbbb1cbc7467a3cc9e2a5d7.jpg",
    oldPrice: 1999,
    price: 1199,
    rating: 4.8,
    reviews: 438,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Classic wooden music box with a soothing melody and vintage charm."
},

{
    id: 513,
    name: "Premium Pen Gift Set",
    image: "https://i.pinimg.com/736x/6f/a3/13/6fa313e997ca9de924df6f838492e96b.jpg",
    oldPrice: 2299,
    price: 1399,
    rating: 4.8,
    reviews: 512,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "Luxury pen gift set suitable for professionals, students, and executives."
},

{
    id: 514,
    name: "Mini Indoor Plant Gift",
    image: "https://i.pinimg.com/1200x/d9/4e/75/d94e75f289eb93832c3e512f9d988964.jpg",
    oldPrice: 999,
    price: 599,
    rating: 4.7,
    reviews: 451,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "A beautiful mini indoor plant that makes a refreshing and thoughtful gift."
},

{
    id: 515,
    name: "Personalized Wooden Plaque",
    image: "https://i.pinimg.com/1200x/11/56/ac/1156ac9a6d3e5349fb4336c0846930bc.jpg",
    oldPrice: 1899,
    price: 1099,
    rating: 4.9,
    reviews: 577,
    discount: "42% OFF",
    delivery: "FREE Delivery",
    description: "Custom wooden plaque engraved with your favorite message or quote."
},

{
    id: 516,
    name: "Luxury Perfume Gift Set",
    image: "https://i.pinimg.com/736x/63/41/fc/6341fc9638eafe161b0e7253e428c391.jpg",
    oldPrice: 3999,
    price: 2499,
    rating: 5.0,
    reviews: 941,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Premium perfume gift set with long-lasting fragrances for every occasion."
},

{
    id: 517,
    name: "Decorative Snow Globe",
    image: "https://i.pinimg.com/1200x/11/18/76/1118768010a003d18000330c41035f07.jpg",
    oldPrice: 1599,
    price: 949,
    rating: 4.8,
    reviews: 483,
    discount: "41% OFF",
    delivery: "FREE Delivery",
    description: "Beautiful decorative snow globe that makes a charming keepsake gift."
},

{
    id: 518,
    name: "Luxury Gift Basket",
    image: "https://i.pinimg.com/736x/72/18/e0/7218e0c62938bf9a9c15756920c40e63.jpg",
    oldPrice: 3199,
    price: 1999,
    rating: 4.9,
    reviews: 728,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Premium gift basket filled with delightful treats and elegant packaging."
},

{
    id: 519,
    name: "Couple Photo Frame",
    image: "https://i.pinimg.com/1200x/c9/2e/3b/c92e3b697dc6b1f0c012cea3befc99fc.jpg",
    oldPrice: 1499,
    price: 899,
    rating: 4.8,
    reviews: 536,
    discount: "40% OFF",
    delivery: "FREE Delivery",
    description: "Stylish couple photo frame designed to preserve your most cherished memories."
},

{
    id: 524,
    name: "Surprise Gift Combo",
    image: "https://i.pinimg.com/736x/04/90/a2/0490a24824a9bac11b395c65e28c32c4.jpg",
    oldPrice: 2799,
    price: 1699,
    rating: 5.0,
    reviews: 865,
    discount: "39% OFF",
    delivery: "FREE Delivery",
    description: "A surprise gift combo featuring premium items, making every celebration unforgettable."
},
{
    id: 520,
    name: "Luxury Dry Fruit Gift Box",
    image: "https://i.pinimg.com/736x/86/5c/ea/865ceaa7de40584144578fa57670b904.jpg",
    oldPrice: 2499,
    price: 1699,
    rating: 4.9,
    reviews: 684,
    discount: "32% OFF",
    delivery: "FREE Delivery",
    description: "Premium dry fruit gift box packed with almonds, cashews, pistachios, and raisins, ideal for festive celebrations."
},

{
    id: 521,
    name: "Cute Soft Toy Gift Set",
    image: "https://i.pinimg.com/736x/7d/db/4c/7ddb4cc4bf4353e185736f579775a228.jpg",
    oldPrice: 1599,
    price: 999,
    rating: 4.8,
    reviews: 523,
    discount: "38% OFF",
    delivery: "FREE Delivery",
    description: "Adorable soft toy gift set perfect for birthdays, anniversaries, and special surprises."
},

{
    id: 522,
    name: "Luxury Perfume Gift Kit",
    image: "https://i.pinimg.com/736x/04/d3/4d/04d34db4c0d06a8666c97b7d7c810e0f.jpg",
    oldPrice: 2999,
    price: 1899,
    rating: 4.9,
    reviews: 742,
    discount: "37% OFF",
    delivery: "FREE Delivery",
    description: "Premium perfume gift kit featuring long-lasting fragrances with elegant packaging."
},

{
    id: 523,
    name: "Personalized Name Photo Frame",
    image: "https://i.pinimg.com/1200x/a8/21/ea/a821ea9454f4385ce88dbcc366f8c596.jpg",
    oldPrice: 1999,
    price: 1299,
    rating: 4.8,
    reviews: 618,
    discount: "35% OFF",
    delivery: "FREE Delivery",
    description: "Beautiful personalized photo frame with custom name engraving, perfect for memorable gifting."
}

],
};
const categoryParams = new URLSearchParams(window.location.search);

const category = categoryParams.get("category");



console.log("Category:", category);
console.log("Available Categories:", Object.keys(products));
console.log("Products:", products[category]);

document.getElementById("categoryTitle").innerHTML = category;

const container = document.getElementById("productContainer");

if (products[category]) {

    products[category].forEach(product => {
        container.innerHTML += `
<div class="product-card">

    <div class="discount-badge">
        ${product.discount}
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

    </div>


    <p class="delivery">
        🚚 ${product.delivery}
    </p>


    <div class="button-group">

        <button class="wishlist-btn"
        onclick="addWishlist(${product.id})">
            ❤️ Wishlist
        </button>


        <button class="cart-btn"
        onclick="addCart(${product.id})">
            🛒 Add Cart
        </button>


        <button class="buy-btn"
        onclick="buyNow(${product.id})">
            ⚡ Buy Now
        </button>

    </div>


</div>
`;

   


    });

} else {

    container.innerHTML = "<h2>No Products Found</h2>";

}

// ================= COMMON FUNCTION =================

function getProductById(id) {

    for (let category in products) {

        let product = products[category].find(item => item.id === id);

        if (product) return product;

    }

    return null;

}

// ================= VIEW DETAILS =================

function viewDetails(id) {

    window.location.href = "products.html?id=" + id;

}

// ================= ADD TO CART =================

function addCart(id) {

    let product = getProductById(id);

    if (!product) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("✅ Product Added to Cart");

}

// ================= WISHLIST =================

function addWishlist(id) {

    let product = getProductById(id);

    if (!product) return;

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    let existing = wishlist.find(item => item.id === id);

    if (existing) {

        alert("❤️ Already in Wishlist");

        return;

    }

    wishlist.push(product);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    alert("❤️ Added to Wishlist");

}

// ================= BUY NOW =================

function buyNow(id) {

    let product = getProductById(id);

    localStorage.setItem("buyNowProduct", JSON.stringify(product));

    window.location.href = "checkout.html";

}
function viewProduct(id){

    window.location.href = "product.html?id=" + id;

}