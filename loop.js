   /* const prompt = require('prompt-sync')();
let a = prompt("Enter the limit");
for(let i = 2;i<=a;i++){
   let isPrime = true;
   for(let j=2;j*j<=i;j++){
      if(i%j===0){
         isPrime=false;
      }
   }
   if(isPrime){
   console.log(i+ " prime");
}else{
   console.log(i+ " notprime");
}
}
function isOdd(num){
   return num%2!=0;
}
function iseven(num){
   return num%2==0;
}

const oddarr=arr.filter(isOdd);
const evenarr=arr.filter(iseven);
console.log(oddarr);
console.log(evenarr);

const arr=[1,2,3,4,5];
const product = arr.reduce((total,currentitem)=>{
return total*currentitem;
},1);
console.log(product);

const arr=[1,2,3,4,5];
const mapp=arr.map((num)=>num+1)
console.log(mapp);

const arr=[1,2,3,4,5];
const odd=arr.filter((num)=>num%2!=0);
const even = arr.filter((num1)=>num1%2==0)
console.log(odd);
console.log(even);
console.log(arr);
const arr=[1,2,3,4,5];
function methodss(array){

   return array
   .filter((num)=>num%2==0)
   .map((num)=>num*3)
   .reduce((tot,curr)=>tot+curr);
}
console.log(methodss(arr));


function camelize(str){
   return str
   .split('-')
   .map((word,index)=>index==0? word:word[0].toUpperCase()+word.slice(1))
   .join('');
}
console.log(camelize('my-long-string'));
function filteredrange(arr,a,b){
   const filtered =arr.filter((num)=>num>=a&&num<=b);
   return filtered;
}
console.log(filteredrange([1,2,3,4,5],2,3));

function duplicates(arr){

   let result=[];
   for(str of arr){
      if(!result.includes(str)){
         result.push(str);
      }
   }
   return result;
}
let strings=["yogi","ram","01","yogi","ram","01","yogi","ram","01"];
console.log(duplicates(strings));
*/
const arr=[
   {"name":"john","age":10},
   {"name":"alice","age":10},
   {"name":"doe","age":10}
]
function average(values){
   const avg=values.reduce((total,values)=>total+values.age,0)/values.length;
   return avg;
}
console.log(average(arr));