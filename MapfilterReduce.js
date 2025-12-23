let arr = [4,3,2,7,6,2];

function Operation(arr) {
    let newArr = arr.map((ele)=>ele*2);
    return newArr;
}

console.log(Operation(arr));

function OperationTwo(arr) {
    let newArr = arr.filter((ele)=>ele%2===0);
    return newArr;
}

console.log(OperationTwo(arr));

function OperationThree(arr){
        let output = arr.reduce((acc, curr)=>{
        acc+=curr;
        return acc;
    })
    return output
}

console.log(OperationThree(arr));