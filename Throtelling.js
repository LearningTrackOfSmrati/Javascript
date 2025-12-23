function Throtelling(fun, delay) {
  let lastCall = 0;
  return function(...args){
     let now = Date.now();
     if(now - lastCall< delay){
        return;
     }
     lastCall = now;
     return fun(...args);

  }
}

function sendMessage(message){
    console.log('send that', message);
}

const sendMessageWithThrotelling = Throtelling(sendMessage , 100);
sendMessageWithThrotelling("Hi");
sendMessageWithThrotelling("Hi How");
sendMessageWithThrotelling("Hi How are");
sendMessageWithThrotelling("Hi How are you?")