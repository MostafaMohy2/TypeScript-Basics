const nums3: number[] = [1, 2, 3, 1, 3, 6]

function getDistinctNumbers(numbers: number[]): void {
  const counts = new Map<number, number>();

  for (const n of numbers) {
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }

  for (const [n, count] of counts) {
    console.log(`${n}->${count}`);
  }
}

getDistinctNumbers(nums3);