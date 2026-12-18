
// reverse number 
let num = 2354;// 4532
let copy = num;
 let reverse = 0;// 4321

// 0 > 0
 while(num> 0){
    //1%10=1
    let lastdigit = num%10;
    // 432 * 10+1
    reverse = reverse * 10 + lastdigit;

    num = Math.floor(num/10);
 }

 console.log(num);
 console.log(reverse);

//  __________________________________________________


//prime number


let num2 = 1056;
let prime = 0;

for(let i = 1; i<=num2; i++){
    if(num2 % i ===0 ){
        prime++;
    }
}
if(prime === 2){
    console.log("it is a prime number")
}else{
    console.log("it is not prime number")
}

//americ number 17=71 it is prime number

// find americ Number
// convert prime number and reverse number in function


// Amstrong number

153 create a cube

153
1+125+27=153
it is amstrong Number


//spi number

1124
1*1*2*4=8
1+1+2+4=8


//Neoan

9 square 81 then 8+1 = 9


//palindrome number
//Febonachhi series

