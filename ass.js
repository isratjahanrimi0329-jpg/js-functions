// calculatesum
function  calculateSum(x,y){
    return x+y;
}
const result= calculateSum(3,4)
console.log(result);



// isEven
function isEven(n){
  return n%2==0
}
const rlt=isEven(4)
console.log(rlt)


// findMax
function findMax(ln){
    return Math.max(...ln)
}
const largest=findMax([1,2,3,4,5,6,7,8])
console.log("the largest number is:",largest)



// filterOddNumbers
 function filterOddNumbers(odd){
    return odd.filter(element=>element%2!==0)
}
  const x=filterOddNumbers([1,2,3,4,5,6,7,8,9,10])
  console.log(x)


//   countWords
function countWords(c){
    
    return c.trim().split(/\s+/).length;
}

const str = countWords("hello world");
console.log(str)


//  removeDuplicates
function  removeDuplicates(d){
    return [...new Set(d)]
}
const numbers= removeDuplicates([1,2,3,4,5,6,7,2,5,8,])
console.log(numbers);


 
 