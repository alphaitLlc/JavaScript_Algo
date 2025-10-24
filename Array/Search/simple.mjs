const arr = new Array(100).fill(null).map((_, i) => i + 1);
//console.log(arr);

function searchSimple(arr, index) {

    //  loop through the array
        for (let i = 0; i < arr.length; i++) {
        // check if the current index matches the given index
        if (i === index) {
            // return the value at the current index
            return arr[i];
        }
    }   
  }

const result = searchSimple(arr, 2);
console.log(result);