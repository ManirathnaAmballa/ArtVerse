let orders = JSON.parse(localStorage.getItem("orders")) || [];

let ordersList = document.getElementById("ordersList");


if(orders.length === 0){

    ordersList.innerHTML =
    "<h3>No Orders Found</h3>";

}

orders.forEach((order,index)=>{


    let div = document.createElement("div");

    div.classList.add("order-card");


    div.innerHTML = `

        <h2>📦 Order ${index+1}</h2>

        <p><b>Order ID:</b> #${order.orderId}</p>

        <p><b>Name:</b> ${order.customerName}</p>

        <p><b>Mobile:</b> ${order.mobile}</p>

        <p><b>Address:</b> ${order.address}</p>

        <p><b>Payment:</b> ${order.payment}</p>

        <p><b>Amount:</b> ₹${order.amount}</p>

        <p><b>Date:</b> ${order.date}</p>

        <p class="status">
        🚚 Order Confirmed
        </p>

        <hr>

    `;


    ordersList.appendChild(div);

});
