const arr = new Array(100).fill(null).map((_, i) => i + 1);
//console.log(arr);

function binarySearch(arr, target) {
   //Here i have  to know the middle of array  
   //That i need le start and end of Array 

    let left = 0;  // Start 
    let right = arr.length - 1; //end of array 
    //Now  i need the middle 

    /* la logique est que  nous un nombre n   dont nous cherchons la position
     dans la position dans un tableau trié puis que nous avons divisé notre tableau à deux  le début, le milieu et la fin*/
  
     //we check if the start is  less or equl at right 
    while (left <= right) {
        
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) {
            return mid; // Target found
        } else if (arr[mid] < target) {
            left = mid + 1; // Search in the right half
        } else {
            right = mid - 1; // Search in the left half
        }
    }
    return -1; // Target not found
}


const index = 5; // Example target to search for
const result = binarySearch(arr, index);
if (result !== -1) {
    console.log(`Target ${index} found at index ${result}`);
}else {
    console.log(`Target ${index} not found in the array`);
}