let arr = [4,3,2,4,9,7,7,54,3,54]
let arr1=[2,3,4,5]
function RemoveDuplicate(arr){
    let data={}
    let val=[]
    for(let i in arr){
        if(!(arr[i] in data)) {
            val.push(arr[i])
          
        }
        
        data[arr[i]]=i;
     
    }
   // console.log(data)
    return val;
}

console.log(RemoveDuplicate(arr))