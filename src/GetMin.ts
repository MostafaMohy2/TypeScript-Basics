const numbers: number[] = [8, -1, 2, 5];

function getMin(num: number[]) {
  let min: number = 0;
  for (let i = 0; i < num.length; i++) {
    if (num[i] < min) {
      min = num[i];
    }
  }
  console.log(min);
}

getMin(numbers);
