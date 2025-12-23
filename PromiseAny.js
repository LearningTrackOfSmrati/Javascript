const P1 = new Promise((resolve,reject)=>reject("P1"));
const P2 = new Promise((resolve, reject)=>reject("P2"));

Promise.myAny = (arr)=>{
    return new Promise((resolve, reject)=>{
        let error=[];
        let count=0;
        for(let i in arr){
           arr[i].then((data)=>resolve(data)).catch((err)=>{
            error[i] = arr;
            count++;
            if(arr.length === count){
                reject(new AggregateError(error,"All promises were rejected"));
            }
           })
        }
        if(arr.length <0){
            reject(new AggregateError("No data"));
        }
    })
}
Promise.myAny([P1,P2]).then((res)=>console.log(res)).catch((err)=>console.log(err));