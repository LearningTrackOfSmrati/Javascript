let obj = {
    name:"Smrati",
    age: 28
}

function printInfo(c){
    console.log(this.name, this.age, ["a","b"]);
}

let data=printInfo.bind(obj)
data()