const input =  [23,45, null, "string",-1, 36]

function SecondMax(arr) {
    let max=0;
    let secMax=0;
    for(let i in arr) {
        console.log("arrrr",arr[i])
        if(typeof(arr[i]) === "number"){
            console.log("abc")
            if(arr[i]>max) {
                secMax = max;
                max = arr[i]
            }else if(secMax < arr[i]){
                secMax = arr[i]
            }
        }
        console.log("max",max)
        console.log("secMax", secMax)
    }
    return secMax;
}

console.log(SecondMax(input));

 const data = await fetch("https://jsonplaceholder.typicode.com/users/2");
    const json = await data.json();
    setUserData(json);
    console.log(json);