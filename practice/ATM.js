// let userName = "vaishnavi";
// let userAccountNumber = "35647678709";
// let userPinCode = "1234";
// let balance = 10000;
// let exit = true;

// let pin = prompt("Enter your pin :");
// if (userPinCode == pin) {
//     while (exit) {
//         let userChoice = prompt(
//             "1.Deposit \n2.Withdraw \n3.View Balance \n4.Chnange pin code \n5.insufficent balance"
//         );

//         switch (userChoice) {
//             case "1":
//                 let ammount = Number(prompt("Enter Amount: "));
//                 balancde = balance + ammount;
//                 break;

//             case "2":
//                 let amountWithdrow = Number(prompt("Enter Amount: "));
//                 if (amountWithdraw <= balance) {
//                     balance = balance - amountWithdrow;
//                     alert("Your successfully withdrow amount" + amountWithdrow);
//                     alert("Your current balance is: " + balance);
//                 } else {
//                     alert("Insufficent Funds!")
//                 }
//                 break;

//             case 3:
//                 alert("Your balance is:" + balance);
//                 break;
//             case 4:
//                 let currentPincode = prompt("Enter your current pin code :");
//                 if (currentPincode === userPinCode) {
//                     let newPincode = prompt("Enter new pin code: ");
//                     userPinCode = newPincode;
//                     alert("Pin code chnage")
//                 }else{
//                     alert("Sorry we cant match your current pincode")
//                 }
//                 break;
//             case "5":
//                 exit = false;
//                 break;
//             default:
//                 alert("Enter Correct choice..!")
//         }
//     }


// }

// console.log("Hello vaishnavi");
// console.log("vaishnavi sundarrao kadam");
// console.log("i love javascript");


// const student ={
//     fullName :"vaishnvi kadam",
//     CGPA : 9.49,
//     IsPass :true,
//     age : 20,
// };
// console.log(student);


// const product ={
//     PenName : "BallPen",
//     PenRate :  7.002,
//     Price : 270,
//     isOFF : 50%"off",
// };
// console.log(product);


// const Profile ={
//     FullName: "vaishnavi kadam.",
//     IsFollowers : true,
//     IsFollowing : false,
//     NoPost : 195,
//     CompanyName:"Microsoft",
// };

// console.log(Profile);

//Arthmatic operators

// let a = 4;
// let b = 3;
// console.log(" a= ", a ," & b = ", b);
// console.log("a +b =",a+b);
// console.log("a -b =", a-b);


// let a = 5;
// let b = 2;

// console.log(" a = ", a , " b = ", b);
// a = a + 1;
// console.log(" a = ",a)

//assignment operators

let a = 5;
let b = 3;

a += 8;
a = a + 8;
console.log("a = ",a);