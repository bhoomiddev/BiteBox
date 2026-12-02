// let name = prompt("what is your name");
// alert( "Welcome "+name+" to the BiteBox");

// alert pop up code 



let customerName = prompt("Enter your name");
alert("Welcome " + customerName + " to the BiteBox");

let menuname = confirm("would you like to see the menu?");
if(menuname){
 const menu= prompt("1. pizza  2. Burger 3.veg 4.Non-veg");

switch(menu){
    case "1":
        alert("1. paneer pizza -450 \n 2.farmhouse pizza-550 \n 3.margeta pizza-550");
        break;

         case "2":
        alert("1. veg-Burger -140 \n 2. Aloo Tikki-50 ");
        break;

         case "3":
        alert("1. veg-Biryani-400 \n 2.shahi-panir-550 \n 3.momos-250");
        break;

         case "4":
        alert("1.Mutton Handi-450 \n 2.Biryani-550 \n 3.Fish Fry-550");
        break;

        default:
            alert("please choos right one menu");
}

for(i=1; i<=1; i++){
    let Fooditem = prompt("Enter Food Item");
    let Quantity = prompt ("Enter Quantity");
    console.log( Fooditem +" " + Quantity);

}

}
else{alert("no problem, you can order later");}