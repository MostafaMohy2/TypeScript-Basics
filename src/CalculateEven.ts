let nums1 : number[] = [1, 4, 2, 5, -1, 8]

function calculateEven(num: number[]) {
    let sum = 0
    for(let i = 0; i < num.length; i++) {
        if(num[i] % 2 === 0) {
            sum += num[i]
        }
    }
    console.log(sum);
}

calculateEven(nums1);