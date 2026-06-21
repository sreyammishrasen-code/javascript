// console.log("HelloWorld")

// let i=1;
// let sum=0;
// while(i<=5)
// {
    
//     sum=sum + i;
//     i++;
//     console.log(sum);
    
// }
  //Write a function to check the largest of three numbers

  function max(a, b, c)
  
  {
    let max
    if(a<b)
        max=b
    else 
        max=a
    return max<c ?  c:max
     

        
  }
  
   console.log( max(10, 20, 30))

  let nums=[1, 2, 3, 4, 5, 6, 7, 8, 9]

{
console.log(nums.join("  join ")) 
}

console.log(nums.slice(3, 3)) 

let result = nums.map(n1 => n1 + 3);

console.log(result) // [3, 4, 5, 6, 7]

let even = result.filter((n) => 
   
    {
    return n % 2 == 0;
})

// let even = result.filter(n => n % 2 != 0);
console.log(even) // [3, 5, 7]

