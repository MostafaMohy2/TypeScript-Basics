let nums : number[] = [8,0,1,5];

function containsValue(num: number[], target: number){
    for(let i = 0; i < num.length; i++){
        if(num[i] === target){
            console.log(num[i]);
            console.log("yes");
            return;
        }
    }
    console.log("no");
} 

containsValue(nums, 1);