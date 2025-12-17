let str ='welcome to javascript and ready to be a techy';
let str2 = str.split(" ");
// console.log(str2)
let count =0;
for (let word of str2 ){
    if(word === 'to'){
        count ++;
    }
}
  console.log('the word' ,'to', 'is found',count,'times')