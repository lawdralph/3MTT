//intiaizing variables
let paymentPrice = 0;
let finalPayment = 0;
let shipingFee = 0;

//discount rates
const discountTen = 0.10;
const discountTwenty = 0.20;


//Get user input and convert it to a number
let amount = window.prompt("Enter the amount you want to spend:");
amount = Number(amount);

//check if the input is a valid number and calculate the payment price based on the amount
if (isNaN(amount)) {
    console.log("Please enter a valid number.");
}else if(amount >= 50.0 && amount <= 100.0) {
    paymentPrice = amount - (amount * discountTen);

}else if(amount > 100.0) {
    paymentPrice = amount - (amount * discountTwenty);
}
else{
    paymentPrice = amount;
};
if(paymentPrice < 75.0) {
    shipingFee = 5.0;
    finalPayment = paymentPrice + shipingFee;
}else{
       finalPayment = paymentPrice;
    }

console.log("The amount is: " + amount);
console.log("Your discount is: " + (amount - paymentPrice));
console.log("shipping fee: " + shipingFee);
console.log("Your pament price is: " + finalPayment);
