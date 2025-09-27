// Find the largest number in an array  numbers= [1,2,3,4,5]

let numbers = [1,2,3,4,5];
let newarr = Math.max(...numbers);
console.log(newarr);


// reverse an array without using .reverse() method arr = [1,2,3,4,5]

let arr = [1,2,3,4,5];

let aj = [];
for(let i= arr.length - 1; i>=0; i--){
    aj.push(arr[i]);
}
console.log(aj);

// fruits = ['apple', 'banana', 'mango'] add 'orange' at the end of this array

let fruits = ['apple', 'banana', 'mango'];
fruits.push('orange');
console.log(fruits);


// sum of all numbers in an array arr1 = [1,2,3,4,5]

let arr1 =[1,2,3,4,5];
let sum = 0;
for (let i =0; i<arr1.length; i++){
    sum += arr1[i];
}
console.log(sum);

// find the index of 'banana' in the array fruits1 = ['apple', 'banana', 'mango']

let fruits1 = ['apple', 'banana', 'mango'];

let ind = fruits1.indexOf('banana');
console.log(ind);

// find the even numbers in an array arr2 = [1,2,3,4,5,6]

let arr2 = [1,2,3,4,5,6];

for(let i = 0; i<= arr2.length; i++){
    if(arr2[i] %2 === 0){
        console.log(arr2[i]);
        
    }
}

// create unique array from the given array arr3 = [1,2,2,3,4,4,5]

let arr3 = [1,2,2,3,4,4,5];
let unArr = [...new Set(arr3)];
console.log(unArr);

// convert array to string with comma arr4 = [1,2,3,4,5]

let arr4 = [1,2,3,4,5];
let str = arr4.toString();
console.log(str);


// ascending order without using .sort() arr5 = [5,3,1,4,2]

let arr5 = [5,3,1,4,2];
for(let i = 0; i< arr5.length; i++){
    for(let j = i+1; j< arr5.length; j++){
        if(arr5[i] > arr5[j]){
            let temp = arr5[i];
            arr5[i] = arr5[j];
            arr5[j] = temp;
        }
    }
}
console.log(arr5);


// convert nested array to single array arr6 = [[1,2],[3,4],[5]]

let arr6 = [[1,2],[3,4],[5]];
let singleArr = arr6.flat();
console.log(singleArr);