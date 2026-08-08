// Student Registration

let student = {
    name: "dhana",
    age: 26,
    department: "CSE",
    courseFee: 25000
};

console.log("Student Name :", student.name);
console.log("Age :", student.age);
console.log("Department :", student.department);
console.log("Course Fee : ₹" + student.courseFee);

if (student.age >= 18) {
    console.log("Status : Eligible");
} else {
    console.log("Status : Not Eligible");
}

//employee salary calculated
function calculateSalary(basicSalary, bonus, deduction) {
    let totalSalary = basicSalary + bonus - deduction;
    console.log("Total Salary :", totalSalary);
}
calculateSalary(40000, 5000, 2000);

//shopping cart
let cart=[
    "laptop",
    "mobile",
    "headphones",
    "keyboard"
]
cart.push("mouse");
cart.pop();
console.log("total products in cart:", cart.length);
console.log("first item in cart :", cart[0]);
console.log("last item in cart :", cart[cart.length-1]);

// Login Validation

let username = "admin";
let password = "12345";

let enteredUser= "admin";
let enteredPass = "12345";

if (username === enteredUser && password === enteredPass) {
    console.log("Login Success");
} else {
    console.log("Invalid Username or Password");
}
//movie ticket booking


let age = 18;

// Ternary Operator
let status = (age >= 18) ? "Eligible" : "Not Eligible";

console.log("status :",status);

// Employee Search

let employees = [
    { name: "Arun", salary: 25000 },
    { name: "Kavin", salary: 40000 },
    { name: "Ravi", salary: 55000 }
];

// Find Employee
let findemp= employees.find(emp => emp.name === "Kavin");

console.log(findemp);

// Product Filter

let products = [
    { name: "Pen", price: 20 },
    { name: "Notebook", price: 150 },
    { name: "School Bag", price: 800 },
    { name: "Water Bottle", price: 350 },
    { name: "Calculator", price: 600 },
    { name: "Lunch Box", price: 450 }
];

// Filter Products
let filteredProducts = products.filter(product => product.price < 500);

console.log(filteredProducts);

//student marks
let marks=[45,56,67,89];

let newmarks=marks.map(mark=>mark+5);
console.log(newmarks);

// Attendance Checker

let marka = [90, 85, 70, 65];
let result = marka.every(mark => mark > 50);
console.log(result);

// OTP Generator

let otp = Math.floor(100000 + Math.random() * 900000);
console.log("Your OTP :", otp);

// Password Strength Checker

let passwords = "Dhana@31";

let hasLength = passwords.length >= 8;
let hasNumber = /[0-9]/.test(passwords);
let hasUppercase = /[A-Z]/.test(passwords);
let hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(passwords);

if (hasLength && hasNumber && hasUppercase && hasSpecial) {
    console.log("Strong Password");
} else {
    console.log("Weak Password");
}

// Product Search
let product = ["Laptop", "Mobile", "Watch", "Camera"];
let searchProduct = "Mobile";
if (product.includes(searchProduct)) {
    console.log("Available");
} else {
    console.log("Not Available");
}

// Digital Clock

function digitalClock() {
    let date = new Date();
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    let period = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours ? hours : 12;

    console.log(hours + ":" + minutes + ":" + seconds + " " + period);
}
// Update Every Second
setInterval(digitalClock, 1000);

// Countdown Timer

let count = 10;

let timer = setInterval(() => {

    console.log(count);

    count--;

    if (count < 0) {
        clearInterval(timer);
    }

}, 1000);

// Fake API Product Viewer
fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        products.forEach(product => {

            console.log("Product Image :", product.image);
            console.log("Product Name :", product.title);
            console.log("Price :", product.price);
            console.log("----------------------");

        });

    })
    .catch(error => {
        console.log("Error :", error);
    });

// Employee Dashboard

let empl = [
    { name: "dhana", salary: 30000 },
    { name: "Priya", salary: 40000 },
    { name: "rama", salary: 50000 },
    { name: "abhi", salary: 35000 }
];

// Total Salary
let totalSalary = empl.reduce((total, employee) => {
    return total + empl.salary;
}, 0);

// Average Salary
let averageSalary = totalSalary / empl.length;

// Highest Salary
let highestSalary = empl.reduce((highest, employee) => {
    return employee.salary > highest ? employee.salary : highest;
}, 0);

console.log("Total Salary :", totalSalary);
console.log("Average Salary :", averageSalary);
console.log("Highest Salary :", highestSalary);

// Online Food Order
let menu = [
    { name: "Pizza", price: 250 },
    { name: "Burger", price: 150 },
    { name: "Shawarma", price: 120 },
    { name: "Fries", price: 80 }
];

console.log("Original Menu :", menu);

// Add Item
menu.push({ name: "Biryani", price: 200 });

// Remove Item
menu.pop();

console.log("Total Items :", menu.length);

// Print Bill
let totalBill = menu.reduce((total, item) => {
    return total + item.price;
}, 0);

console.log("Food Items :");

menu.forEach(item => {
    console.log(item.name, "- ₹" + item.price);
});

console.log("Total Bill : ₹" + totalBill);

// Bank Account
let account = {
    accountHolder: "Dhana",
    balance: 5000,

    deposit(amount) {
        this.balance += amount;
        console.log("Deposited :", amount);
    },

    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn :", amount);
        } else {
            console.log("Insufficient Balance");
        }
    },

    checkBalance() {
        console.log("Current Balance :", this.balance);
    }
};

// Deposit
account.deposit(2000);
// Withdraw
account.withdraw(1000);
// Check Balance
account.checkBalance();

// To-Do List
let tasks = ["Study JavaScript", "Complete Assignment", "Practice Coding"];
console.log("Original Tasks :", tasks);
// Add Task
tasks.push("Learn React");
console.log("After Add :", tasks);
// Delete Task
tasks.splice(1, 1);
console.log("After Delete :", tasks);
// Update Task
tasks[1] = "Complete Project";
console.log("After Update :", tasks);
// Show All Tasks
console.log("All Tasks :");
tasks.forEach((task, index) => {
    console.log((index + 1) + ". " + task);
});

// Mini E-Commerce Product Management
// Mini E-Commerce Product Management

let prod = [
    {
        name: "Laptop",
        price: 50000,
        category: "Electronics",
        stock: 10
    },
    {
        name: "Mobile",
        price: 20000,
        category: "Electronics",
        stock: 15
    },
    {
        name: "Shoes",
        price: 2500,
        category: "Fashion",
        stock: 20
    }
];

// Add Product
let newProduct = {
    name: "Watch",
    price: 3000,
    category: "Fashion",
    stock: 8
};

prod.push(newProduct);

console.log("Product Added Successfully");

// Search Product
let searchProducts = prod.find(product => product.name === "Mobile");

console.log("Search Result :", searchProducts);

// Filter by Category
let filteredProduct= prod.filter(
    product => product.category === "Electronics"
);

console.log("Electronics Products :", filteredProduct);

// Total Stock
let totalStock = prod.reduce((total, product) => {
    return total + product.stock;
}, 0);

console.log("Total Stock :", totalStock);

// Total Inventory Value
let inventoryValue = prod.reduce((total, product) => {
    return total + (product.price * product.stock);
}, 0);

console.log("Total Inventory Value : ₹" + inventoryValue);