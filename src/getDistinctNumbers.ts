const nums2: number[] = [1, 2, 3, 2, 1, 6, 3, 4, 5, 2]

function getDistinctNumbers(numbers: number[]): void {
  const distinct: number[] = [];

  for (let i = 0; i < numbers.length; i++) {
    let isDistinct = true;
    for (let j = 0; j < i; j++) {
      if (numbers[i] === numbers[j]) {
        isDistinct = false;
        break;
      }
    }
    if (isDistinct) {
      distinct.push(numbers[i]);
    }
  }

  console.log(`Count of distinct numbers: ${distinct.length}`);
  console.log(`Distinct numbers: ${distinct.join(' ')}`);
}

getDistinctNumbers(nums2);