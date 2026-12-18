
// let array = [2, 3, 4, 5, 6, 7, 8, 9, 10];

// for (let i = 0; i < array.length; i++) {
//     let isPrime = true;

//     if (array[i] <= 1) {
//         isPrime = false;
//     }

//     for (let j = 2; j < array[i]; j++) {
//         if (array[i] % j == 0) {
//             isPrime = false;
//             break;
//         }
//     }

//     if (isPrime) {
//         console.log(arr[i]);
//     }
// }


function primeNumberFromArray(arr){
    for(let i =0; i<arr.length; i++){
        let element = arr[i];
        let primeValue = 0;
        for(let j = 1; j<=element; j++){
            if(element % j === 0){
                primeValue++;
            }
        }
        if(primeValue === 2){
            console.log(element);
        }
    }
}

let array = [12,17,19,23,29,44,62,78,54];
primeNumberFromArray(array);
