let obj ={
    namee:"Rahul",
    color:"red"
}
function PurchaseCar(brand){
    console.log(this.namee +" "+"is purchasing"+" "+ this.color +" "+ brand)
}

// PurchaseCar.call(obj, "Farrari");

Function.prototype.myCall = function(context={}, ...args) {
  if( typeof(this) !== "function"){
    console.log(this+" "+ "is not a function");
  }

  context.fo = this;
  context.fo(...args);
}
PurchaseCar.myCall(obj, "Farrari");

Function.prototype.myApply = function(context={}, args=[]) {
    if( typeof(this) !== "function"){
      console.log(this+" "+ "is not a function");
    }
  
    context.fo = this;
    context.fo(args);
  }
PurchaseCar.myApply(obj, "Farrari");

Function.prototype.myBind = function(context={}, ...args) {
    if( typeof(this) !== "function"){
      console.log(this+" "+ "is not a function");
    }
  
    context.fo = this;
    return function(){
    return context.fo(...args);
    }
  }
  PurchaseCar.myBind(obj, "Farrari")();