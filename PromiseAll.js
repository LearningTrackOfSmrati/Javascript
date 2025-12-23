const P1 = new Promise((resolve, reject)=>resolve("Promise1"));

const P2 = new Promise((resolve, reject)=>resolve("Promise2"));

Promise.myAll = (arr)=>{

    return new Promise((resolve, reject)=>{
        let result=[];
        let counter=0;
        for(let i in arr){
           arr[i].then((data)=>{
            result[i] = data;
            counter++;
            if(arr.length === counter){
                resolve(result)
            }
           }).catch((err)=>reject(err))
        }
    })
   
}

Promise.myAll([P1,P2]).then((res)=>console.log(res)).catch((err)=>console.log(err));

