// Assignment 4 Logical operators

// AND operator
let age = 18;

let feePaid = true;

if (age <= 19 && feePaid == true) {
  console.log("You are Allowed in the Hall");
} else {
  console.log("You are Not Allowed in the Hall");
}
// agar user ka age 18 + ta awr feepaid true ta to Allowed hoga otherwise not Allowed

// OR operator

let email = true;

let phoneNumber = false;

switch (true) {
  case email == true || phoneNumber == true:
    console.log("You have Successful Login");
    break;
  case email == false || phoneNumber == false:
    console.log("You have not Successful Login");
  default:
    alert("please Correct email and Number enter");

    break;
}

// yha per agar 1 condation true ho to output true hoga 2 false per false diga

// NOT operator

let isBlocked = false;

if (!isBlocked) {
  console.log(true);
} else {
  console.log(false);
}

// aghar condation true to false diga aghar condation false howa to true diga

// combine operator

let isLoggedin = true;

let isPremium = false;

let hasCoupon = true;

if (isLoggedin && (isPremium || hasCoupon)) {
  console.log("Congratulations! You got a discount");
} else {
  console.log("Sorry! No discount");
}

// ya hum ny combine operator use kia ja dono condation true hoga to true diga otherwise false diga
