let arr = [4,3,2,8,4,9,7,7,8,54,3,3,54,54]
let arr1=[2,3,4,5,5]
function Counter() {
  let data={};


  for(let i in arr){
    if(data[arr[i]]){
     data[arr[i]]++
    }
   
    else{
        data[arr[i]]=1;

    }
  }
 
  return data;
}

console.log(Counter(arr));