// fetch("https://jsonplaceholder.typicode.com/users")
// .then((response) => {
//     return response.json();
// })
// .then((data) => {
//     // console.log(data);
//     data.forEach((user) => {
//         console.log("Fullname: " + user.name);
//         console.log("Username: " + user.username);
//         console.log("Email: " + user.email);
//     })
// });

// async function fetchData() {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");
//     const data = await response.json();
//     data.forEach((user) => {
//         console.log("Fullname: " + user.name);
//         console.log("Username: " + user.username);
//         console.log("Email: " + user.email);
//     });
// }

// async function fetchdata()
// {
//     const response= await fetch("https://jsonplaceholder.typicode.com/todos");
//     const data = await response.json();
//     data.forEach((user)=> 
//     {
//         console.log("title: " + user.title);
//     }
// )
// }

// fetchdata();


async function fetchdata()
{
    const response= await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await response.json();
    data.forEach((user)=> 
    {
        console.log("id: " + user.id );
        console.log("title: " + user.title );
    }
)
}

fetchdata();    

