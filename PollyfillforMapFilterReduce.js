let arr = [4,9,2,4,6,5,1,3,8];

Array.prototype.myMap = function(callbackFun){
  let newArr = [];
  for(let i of this) {
    newArr.push(callbackFun(i));
    
  }
  return newArr
}

console.log(arr.myMap((ele)=>ele*2))

Array.prototype.myFilter = function(callbackFun){
    let newArr = [];
    for(let i of this) {
        if(callbackFun(i))
          newArr.push(i);
      
    }
    return newArr
  }
  
console.log(arr.myFilter((ele)=>ele>4))

Array.prototype.myReduce = function(callbackFun){
    
    let acc=0;
    for(let i of this) {
        acc = callbackFun(acc,i)
    }
    return acc
}

console.log(arr.myReduce((acc,curr)=>{
    acc+=curr;
    return acc;
}))