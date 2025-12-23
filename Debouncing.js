function Debounce(fn, delay){
    let timer;
    return function (...args){
    clearTimeout(timer);
    timer = setTimeout(()=>{
        fn(...args);
    }, delay)
}
}
function Search(query){
    console.log(`Searching for ${query}`);
}
const SearchWithDebounce = Debounce(Search , 100);
SearchWithDebounce('Ha');
SearchWithDebounce('Har')
SearchWithDebounce('Hard');
SearchWithDebounce('Hard Q');
SearchWithDebounce('Hard Ques');
SearchWithDebounce('Hard Question')
SearchWithDebounce('Hard Question of');