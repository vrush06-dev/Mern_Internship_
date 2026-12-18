function DemoHigherOrderFunction(a,b,op) {
    return op(a,b);
}

let add = (a,b) =>a+b;
let sub = (a,b)=> a-b;

console.log(DemoHigherOrderFunction(10,5,add));
console.log(DemoHigherOrderFunction(10,5,sub));
