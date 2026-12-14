const array:number[] = [1, 2, 3, 4, 5,6,7,8,9,10];

function reversedArray(arr:number[]) {
    let reversedarr :number[] =[]
    for(let i = arr.length - 1; i >= 0; i--) {
        reversedarr.push(arr[i])
    }
    console.log(reversedarr);
}

reversedArray(array);