const nums4: number[] = [1, 0, 3, 6, 2, 5];

function selectionSort(numbers: number[]): void {
  for (let i = 0; i < numbers.length - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[j] < numbers[minIndex]) {
        minIndex = j;
      }
    }
    if (minIndex !== i) {
      [numbers[i], numbers[minIndex]] = [numbers[minIndex], numbers[i]];
    }
  }
}
console.log(`original array ${nums4}`);

selectionSort(nums4);

console.log(`sorted array ${nums4}`);
