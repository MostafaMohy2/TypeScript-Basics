const score : number[] = [8, 5,1,3]

function analyzeScore(scores: number[]) {
    let aboveAvg: number = 0
    let belowAvg: number = 0
    let equalAvg:number = 0
    let avg: number = getAvg(scores)

    for (let i = 0; i < scores.length; i++) {
        if (scores[i] > avg) {
            aboveAvg++
        }
        if (scores[i] < avg) {
            belowAvg++
        }
        if (scores[i] === avg) {
            equalAvg++
        }
    }

    console.log(aboveAvg);
    console.log(belowAvg);
    console.log(equalAvg);
    

}

function getAvg(scores: number[]): number {
    let sum: number = 0;
    for (let i = 0; i < scores.length; i++) {
        sum += scores[i];
    }
    return sum / scores.length;
}

analyzeScore(score);