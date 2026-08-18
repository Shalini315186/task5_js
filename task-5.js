// ! Task 1: Student Details

let name="Arun"
let age=20
let department="BBA"
let cgpa=7.9

console.log(`your Name : ${name}`);
console.log(`your age : ${age}`);
console.log(`your department : ${department}`);
console.log(`your cgpa : ${cgpa}`);

// ! Task 2: Simple Calculator

let a=20
let b=10

console.log(`Addition of ${a} and ${b} is ${a+b}`);
console.log(`Subtraction of ${a} and ${b} is ${a-b}`);
console.log(`Multiplication of ${a} and ${b} is ${a*b}`);
console.log(`Division of ${a} and ${b} is ${a/b} `);
console.log(`Modulus of ${a} and ${b} is ${a%b}`);
console.log(`Power of ${a} and ${b} is ${a**b}`);

// ! Task 3: Age Checker
let age1=prompt("Enter your age : ");
if (age1>=18) {
    alert("you are eligible to vote..")
}else{
    alert("sorry , you are not eligible to vote")
}

// !  Level 2 — Conditions

// ! Task 4: Student Grade

let marks=prompt("Enter your mark : ")

if (marks>=90 && marks<=100) {
    console.log("A");
}else if(marks>=80 && marks<=89){
    console.log("B");
}else if(marks>=70 && marks<=79){
    console.log("C");
}else if(marks>=60 && marks<=69){
    console.log("D");
}else if(marks<60){
    console.log("Fail");
}

// ! Task 5: Login System

correctUsername = "admin"
correctPassword = "1234"

let username=prompt("Enter the Username : ");
let password=prompt("Enter the password : ");

if (correctUsername==username && correctPassword==password) {
    alert("Login Successful")
} else if(correctUsername!=username && correctPassword==password) {
     alert("Invalid username")
}else if(correctUsername==username && correctPassword!=password){
    alert("Invalid Password")
}else if(correctUsername!=username && correctPassword!=password){
    alert("Invalid credentials")
}

//  ! Task 6: ATM Withdrawal

let balance = 10000
let amount=prompt("Enter the withdrawal amount : ")

if (amount > 0 && amount < balance && amount%100==0) {
    let substract=balance-amount;
    alert("your balance is :" + substract)
}

// ! Level 3 — Loops


// ! Task 7: Multiplication Table

let input=7;

for (let index = 1; index <=10; index++){
    console.log(`${input} * ${index} = ${input*index}`);
      
}

// ! Task 8: Reverse Number

let r=12345;
let rev="";

for (let index = r; index > 0; index = Math.floor(index / 10)){
     let digit = index % 10;
    rev = rev * 10 + digit;
   
}
console.log(rev);

//  ! 9. OTP System

let correctOTP = 1234;
let attempts = 0;
let enteredOTP = 0;

while (attempts<3) {
        enteredOTP = Number(prompt("Enter your OTP:"));
        attempts++;
     if (enteredOTP === correctOTP) {
        console.log("OTP verified");
        break;
    }
   
    if (enteredOTP !== correctOTP) {
    console.log("Try again");
}
}
if (attempts==3) {
    alert("Account blocked")
}

// ! Level 4 — Functions

// ! Task 10: Salary Calculator

function calculatesal(basicsalary,bonus) {
    return basicsalary+bonus
}
console.log(calculatesal(30000,5000));


// ! Task 11: Calculator Function

function add(c,d) {
    let adds=c+d;
    console.log("the addition of two number is "+adds);
}
add(10,20)

function subtract(e,f) {
    let sub=e-f;
    console.log("the subtraction of two number is :"+sub);
    
}
subtract(40,20)

function multiply(g,h) {
    let mul=g*h;
    console.log("The multiplication of two number is :"+mul);
}
multiply(5,4)

function divide(i,k) {
    let div=i/k;
    console.log("The division of two number is : "+div);
}
divide(50,10)

// ! Task 12: Eligibility Function


function checkEligiblity(age4, height, weight) {
    if (age4>=21 && height >=170 && weight>=70) {
        console.log("Eligible");
    }else{
        console.log("Not Eligible..");
    }
}

// !  Level 5 — Array Practice

//  ! Task 13: Shopping Cart

let cart = ["Laptop", "Mouse", "Keyboard"];

cart.push("Monitor");
console.log(cart);

cart.splice(1, 1)
console.log(cart);

cart.unshift("Headset")
console.log(cart);

cart.shift();
console.log(cart);

// ! Task 14: Find Maximum

let numbers = [10, 45, 23, 89, 12, 67];

let largest = Math.max(...numbers);

console.log(largest);

// ! Task 15: Remove Duplicate Values

let i=[1, 2, 3, 2, 4, 1, 5];
let result=[...new Set(i)];
console.log(result);




// ! Level 6 — Higher-Order Functions

//  ! Task 16: Employee Salary Filter

let employees = [
  {name: "Arun", salary: 30000},
  {name: "Bala", salary: 50000},
  {name: "Kumar", salary: 25000},
  {name: "Ravi", salary: 70000}
];

let res = employees.filter((employee) => {
    return employee.salary >= 40000;
});

console.log(res);

// ! Task 17: Increase Salary

let increase=employees.filter((emp)=>{
    if (emp.salary < 40000) {
        emp.salary+=5000
    }else if(emp.salary >=40000){
        emp.salary+=10000
    }
    return emp;
})

console.log(increase);

// ! Task 18: Total Salary

let total_salary=employees.reduce((total,emps)=>{
    return total+emps.salary;
},0);
console.log(total_salary);


// ! Task 19: Check Employee

let e=employees.some((empss)=>{
    return empss.salary > 100000;
})
console.log(e);

let res2=employees.every((emp2)=>{
    return emp2.salary >=20000;
});
console.log(res2);

// ! Task 20: Employee Management Mini Program

console.log("...Mini project...");

let employee5 = [
  {
    id: 101,
    namess: "Arun",
    department: "IT",
    salarys: 35000
  },
  {
    id: 102,
    namess: "Bala",
    department: "HR",
    salarys: 45000
  },
  {
    id: 103,
    namess: "Kumar",
    department: "IT",
    salarys: 60000
  }
];

// ! 1. Print all employee names using forEach()

employee5.forEach(empl => {
    console.log(empl.namess);
    
});
// ! 2. Get only IT employees using filter()

let ITemp=employee5.filter((employ)=>{
    return employ.department=="IT";
})

console.log("IT Employee");
console.log(ITemp);

// ! 3. Increase every salary by 10% using map()

let increasesal=employee5.map((emp)=>{
    return{
        ...emp,
        salarys:emp.salarys*1.10
    };
});
console.log("Salary after 10% increase:");
console.log(increasesal);

// ! 4. Find employee with salary ₹45000 using find()

let sals=employee5.find((emp)=>{
    return emp.salarys===45000;
})


console.log("Employee earning ₹45000:");
console.log(sals);

// ! 5. Calculate total salary using reduce()

let totsal=employee5.reduce((tot,emp)=>{
    return tot+emp.salarys;
},0)

console.log("Total salary : " + totsal);

// ! 6. Check whether anyone earns above ₹50000 using some()

let earn=employee5.some((emp)=>{
    return emp.salarys > 50000;
})

console.log("The salary above the $5000");
console.log(earn);

//  ! 7. Check whether everyone earns above ₹20000 using every()

let earns=employee5.every((emp)=>{
    return emp.salarys > 20000
});

console.log("Everyone earnings above $20000 : " + earns);

// ! 8. Sort employees by salary highest → lowest

let sortemp=employee5.slice().sort((m,n)=>{
    return n.salarys-m.salarys
})
console.log("Employees sorted by salary:");
console.log(sortemp);


// ! 9. Destructure each employee's name and salary

console.log("Employee name and salary using destructuring ");

employee5.forEach((emp)=>{
    let {namess,salarys} = emp;
    console.log(namess,salarys);
    
})

// ! 10. Use spread operator to create a new employee list

let newemplist=[...employee5];
console.log("New Employee list : ");
console.log(newemplist);




























