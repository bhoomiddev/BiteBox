let name = "Rani";
alert("welcome" + name + "to the bitebox");

 const menu = prompt(
    "1. Pizaa \n 2.Burger \n 3.veg \n 4.non-veg"
 );
switch (menu){
    case "1":
        alert("1. Pannier Pizaa -450 \n2.Farmhouse Pizza-550 \nMargerent Pizza");
        break;
    case "2":
        alert("1. veg-Burger -250 \n2. veg-biryani-150 \nMomoes 120");
        break;
    case "3":
        alert("1. Matan thali -550 \n2.Chiken-350 \n fry fish");

    default:
        alert("Plzz choose right our menu");
}

for(let i =1; i<=3; i++){
    let foodItems = prompt("Enter Food item:");
    let quantity = prompt("Enterr Quntity:");
    console.log(foodItems+""+quantity);
}