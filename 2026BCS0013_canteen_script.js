const itemlist=[{id:1,name:"Masala Dosa",price:50,category:"Breakfast",desc:"Crispy dosa with potato masala served with sambar.",available:true,image:"dosa.jpg"},{id:2,name:"French Toast",price:100,category:"Breakfast",desc:"Bread dipped in batter and toasted with butter served with honey.",available:true,image:"toast.jpg"},{id:3,name:"Sadhya",price:200,category:"Meals",desc:"Traditional kerala vegetarian meals. Served along with paysam.",available:true,image:"sadhya.jpg"},
    {id:4,name:"Chicken Biriyani",price:150,category:"Meals",desc:"Classic Hyderabadi Chicken biriyani served with raita and pickle.",available:true,image:"biriyani.jpg"},
    {id:5,name:"Cream Bun",price:30,category:"Snacks",desc:"Soft and fresh bun filled with whipped cream topped with sugar.",available:true,image:"cream.jpg"},
    {id:6,name:"Popcorn",price:20,category:"Snacks",desc:"Freshly popped popcorn coated in butter and salt.",available:true,image:"popcorn.jpg"},
    {id:7,name:"Coffee",price:15,category:"Beverages",desc:"Piping hot freshly brewed sweetened coffee.",available:false,image:"coffee.jpg"},
    {id:8,name:"Coke",price:30,category:"Beverages",desc:"Chilled Coca-cola with ice and a lemon slice served in a glass.",available:true,image:"coke.jpg"}];

let orders=[];
let menuContainer = document.getElementById("menuItems");
let cart = [];
let selectedCategory = "All";
let unavailableExists = itemlist.some(function(item) {
    return !item.available;
});
let avilnote=document.getElementById("availabilityNotice");
if (unavailableExists) {
    avilnote.innerHTML = "Some items are unavailable";
}



function displayMenu(array1) {
    menuContainer.innerHTML = "";
    if (array1.length === 0){
        menuContainer.innerHTML = "No matching food items";
        return;
    }

    array1.forEach(function(item) {

        let newCard = document.createElement("div");
        newCard.classList.add("food-card");
        newCard.dataset.id = item.id;

        newCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="food-info">
                <span class="category">${item.category}</span>

                <h3>${item.name}</h3>

                <p>${item.desc}</p>

                <h4>₹${item.price}</h4>

                <span class="availability">
                    ${item.available ? "Available" : "Currently unavailable"}
                </span>

                <button type="button" ${item.available ? "" : "disabled"}>
                    Add to Cart
                </button>
            </div>
        `;

        menuContainer.appendChild(newCard);
    });
    let cards = document.querySelectorAll(".food-card");

    cards.forEach(function(card) {

    let button = card.querySelector("button");

    button.addEventListener("click", function() {

    let itemId = Number(card.dataset.id);

    let existingItem = cart.find(function(cartItem) {
        return cartItem.id === itemId;
    });

    if (existingItem) {
        existingItem.quantity++;
    }
    else {
        let foodItem = itemlist.find(function(item) {
            return item.id === itemId;
        });

        cart.push({
            id: foodItem.id,
            name: foodItem.name,
            price: foodItem.price,
            quantity: 1
        });
    }

    displayCart();


    });

});
}

displayMenu(itemlist);
function applyfilter(){
    let result=itemlist;

    let aonly=document.getElementById("av");
    if(aonly.checked){
    result=itemlist.filter((element)=>{
        return element.available;
    });
    }
    if (selectedCategory !== "All") {
        result = result.filter((element) => {
            return element.category === selectedCategory;
        });
    }

    let ser = document.getElementById("search").value.toLowerCase();

    result = result.filter((element) => {
        return element.name.toLowerCase().includes(ser);
    });

    displayMenu(result);
    
}
let aonly=document.getElementById("av");
aonly.addEventListener("change",function(event){
    applyfilter();
});
let cat = document.querySelectorAll(".categories button")
cat.forEach(function(cate){
    cate.addEventListener("click", function(event) {
        selectedCategory=cate.textContent.trim();
        applyfilter();
});
});
let search=document.getElementById("search");
search.addEventListener("input",function(event){
    applyfilter();
});
function displayCart() {

    let cartContainer = document.getElementById("cartItems");
    let totalElement = document.getElementById("cartTotal");

    cartContainer.innerHTML = "";

    let total = 0;

    cart.forEach(function(item) {

        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartContainer.innerHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div>
                <h3>${item.name}</h3>
                <p>Quantity:</p>
                <div class="control">
                <div>
                <button type="button" data-action="decrease">-</button>
                </div>
                <div>
                <p>${item.quantity}</p>
                </div>
                <div>
                <button type="button" data-action="increase">+</button>
                </div>
                </div>
                </div>
                <div>
                <p><strong>Price</strong>: ₹${item.price}</p>
                <p class="sub">Subtotal: ₹${itemTotal}</p>
                <button type="button" data-action="remove">Remove</button>
                </div>
                
            </div>
        `;
    });
    let cartco=document.getElementById("cartCount");
    let count=0
    cart.forEach(function(item) {

        count+= item.quantity;});
    cartco.innerHTML=count;
    totalElement.textContent = total;
}
let cartContainer = document.getElementById("cartItems");

cartContainer.addEventListener("click", function(event) {

    let button = event.target.closest("button");
    if (!button) return;
    let card = button.closest(".cart-item");
    let itemId = Number(card.dataset.id);

    let existingItem = cart.find(function(cartItem) {
    return cartItem.id === itemId;
});
    if(button.dataset.action=="increase")
    {
        existingItem.quantity++;
    }
    if(button.dataset.action=="decrease")
    {
        existingItem.quantity--;
        if (existingItem.quantity <= 0) {
        cart = cart.filter((element) => {
            return element.id !== existingItem.id;
        });
    }
    }
    if (button.dataset.action=="remove"){
    cart=cart.filter((element   ) => {
        return element.id!=existingItem.id;
    });
    }
    displayCart();

});

let form=document.getElementById("orderform");
form.addEventListener("submit",function(event) {
    event.preventDefault() ;
    let studentName = document.getElementById("name").value.trim();
    let studentID=document.getElementById("roll").value.trim();
    let studentcontact=document.getElementById("num").value.trim();
    if (studentcontact.length !== 10 || isNaN(studentcontact)) {
        alert("Please enter a valid 10-digit contact number");
        return;
    }
    if (studentName == ""){
        alert("Please enter a valid name");
        return;
    }
    if (studentID == ""){
        alert("Please enter a valid roll-number");
        return;
    }
    if (cart.length===0){
        alert("Please add items to cart");
        return;
    }
    let total = 0;

    cart.forEach(function(item) {

        let itemTotal = item.price * item.quantity;
        total += itemTotal;
    });
    orders.push({Orderid:Date.now(),item: cart.map(item => ({...item})),amount:total,time:Date.now(),sname:studentName,sid:studentID,scon:studentcontact,status:"Order Placed"})
    let newOrder = orders[orders.length - 1];

    setTimeout(function() {
    newOrder.status = "Preparing";
    displayOrders();
    }, 5000);

    setTimeout(function() {
    newOrder.status = "Ready for Pickup";
    displayOrders();
    }, 10000);

    setTimeout(function() {
    newOrder.status = "Collected";
    displayOrders();
    }, 15000);
    displayOrders();
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("num").value = "";
    cart = [];
    displayCart();
    let msg=document.getElementById("message");
    msg.textContent = "";
    msg.textContent="Order placed successfully"
});
function displayOrders(){
    let OrderContainer=document.getElementById("orderlist");
    OrderContainer.innerHTML="";
    orders.forEach(function(order){
        let orderHTML="";
        order.item.forEach(function(item) {
        orderHTML += `<p>${item.name} × ${item.quantity}</p>`;
        }); 
        OrderContainer.innerHTML +=`
                <div class=orderitem>
                <div>
                <h3><strong>${order.Orderid}</strong></h3>
                <h4>Ordered Items:</h4>
                ${orderHTML}
                <p>Total amount: ₹ ${order.amount}</p>
                <p>Order placed at: ${new Date(order.time).toLocaleString()}</p>
                </div>
                <div>
                <p class="stat">Status: ${order.status}</p>
                </div>
                </div>
                `
    });
}