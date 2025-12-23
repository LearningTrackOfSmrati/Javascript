const p1 = new Promise((resolve, reject)=>{
    setTimeout(()=>resolve("Promise1"),3000);
})
const p2 = new Promise((resolve, reject)=>{
    setTimeout(()=>resolve("Promise2"),3000);
})
const p3 = new Promise((resolve, reject)=>{
    setTimeout(()=>reject("Promise3"),3000);
})

const res = Promise.any([p1, p2, p3]).then((res)=>console.log(res)).catch((err)=>console.log(err))
console.log(res)