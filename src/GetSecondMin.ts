let numbers1 : number[] = [1, 9, 0, 5, 4, 2]

function getSecondMin(num: number[]) {
    let min: number = num[0];
    let secondMin: number = num[0];
    for(let i = 0; i < num.length; i++) {
        if(num[i] < min) {
            secondMin = min;
            min = num[i];
        }else if(num[i] < secondMin && num[i] != min) {
            secondMin = num[i];
        }
    }
    console.log(secondMin);
}


getSecondMin(numbers1);