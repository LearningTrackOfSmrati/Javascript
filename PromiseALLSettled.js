const P1 = new Promise((resolve, reject)=>resolve("Promise1"));

const P2 = new Promise((resolve, reject)=>reject("Promise2"));

Promise.myAll = (arr)=>{

    return new Promise((resolve, reject)=>{
        let result=[];
        let counter=0;
        for(let i in arr){
           arr[i].then((res)=>{
            result[i] = { status: "fulfilled", res };
           }).catch((err)=>{
            result[i] = { status: "non-fulfilled", err };
        }).finally(()=>{
            counter++;
            if(arr.length===counter){
                resolve(result)
            }
        })
        }
    })
   
}

Promise.myAll([P1,P2]).then((res)=>console.log(res)).catch((err)=>console.log(err));

