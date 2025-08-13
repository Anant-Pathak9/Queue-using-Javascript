function queue(arr,num){
    arr.push(num);
    return arr.shift();
}
var testarr=[1,2,3,4,5];
console.log("Before:"+ JSON.stringify(testarr));
queue(testarr,6);
console.log("Before:"+ JSON.stringify(testarr));
