const scores: number[] = [40, 55, 70, 58];

function assignGrades(grades: number[]) {
  let grade: string;
  let bestscore: number = grades[0];

  for (let i = 0; i < grades.length; i++) {
    if (grades[i] > bestscore) {
      bestscore = grades[i];
    }
  }

  for (let i in grades) {
    console.log(
      `Student ${grades.indexOf(grades[i]) + 1} score is ${grades[i]} and grade is ${(grade = grades[i] >= bestscore - 10 ? "A" : grades[i] >= bestscore - 20 ? "B" : grades[i] >= bestscore - 30 ? "C" : grades[i] >= bestscore - 40 ? "D" : "F")}`,
    );
  }
}

assignGrades(scores);
