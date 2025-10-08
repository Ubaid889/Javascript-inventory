// Task 1: Setting up the Store Inventory
const storeItems = [
    { name: "Laptop", price: 850, inStock: true },
    { name: "Keyboard", price: 75, inStock: false },
    { name: "Mouse", price: 45, inStock: true },
    { name: "Monitor", price: 300, inStock: true },
    { name: "Webcam", price: 60, inStock: false }
];
console.log(storeItems);



// Task 2: Calculating the Total Value
let totalValue = 0;

for (let i = 0; i < storeItems.length; i++) {
    totalValue += storeItems[i].price; // add price to total

    // Task 3: Checking Item Availability
    if (storeItems[i].name === "Keyboard") {
        if (storeItems[i].inStock) {
            console.log(" The Keyboard is available in our store!");
        } else {
            console.log(" The Keyboard is currently out of stock!");
        }
    }
}

console.log(" Total value of all items:", totalValue);

// Task 4: A Function to Calculate Tax
function calculateTotalWithTax(subtotal) {
    let tax = subtotal * 0.10; // 10% tax
    return  subtotal + tax;
}

// Call the function
let finalPrice = calculateTotalWithTax(totalValue);
console.log(" Final price with tax included:", finalPrice);
