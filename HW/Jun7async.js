// async function fetchdata()
// {
//     const response= await fetch("https://jsonplaceholder.typicode.com/todos");
//     const data = await response.json();
//     data.forEach((user)=> 
//     {
//         console.log("id: " + user.id );
//         console.log("title: " + user.title );
//     }
// )
// }
// fetchdata(); 

// async function fetchdata()
// {
//     const response= await fetch("https://j`sonplaceholder.typicode.com/todos")
//     const data =await response.json();//why do you need await, what happenes if you dont use await
//     data.forEach((user)=>
//     {
//         console.log("title:"+user.title );
//     })
// }
// // how to get the title of a specific object by identifying it with the id



async function fetchdata()
{
    const response= await fetch("https://api.openweathermap.org/data/2.5/weather?q=monaco&appid=2c9fadea04c7f289d60128f5cd8626da&units=metric")
    const data =await response.json();
     console.log(data)
}

fetchdata()