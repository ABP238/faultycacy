

function getValue(){
let num1=document.getElementById("First").value;
let num2=document.getElementById("Second").value;
let char=document.getElementById("char").value;
let obj = {
    "+": "-",
    "*": "/",
    "/":"*",
    "-":"+"
};

let b=Math.random()
console.log(b);
if(b<0.1){
    char=obj[char];
}

let res=eval(`${num1} ${char} ${num2}`);

let result=document.createElement('div');
result.textContent=res;
let faa=document.getElementById("faa");
faa.append(result);
}