const P1 = new Promise((resolve,reject)=>reject("P1"));
const P2 = new Promise((resolve, reject)=>resolve("P2"));

Promise.myRace = (arr)=>{
    return new Promise((resolve, reject)=>{
       
        for(let i in arr){
            Promise.resolve(arr[i]).then(resolve, reject);// attaching microtask queue
         //  arr[i].resolve.then((data)=>resolve(data)).catch((err)=>reject(err))
        }
    })
}
Promise.myRace([P1,P2]).then((res)=>console.log(res)).catch((err)=>console.log(err));
