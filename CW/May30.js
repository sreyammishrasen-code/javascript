// setTimeout() - execute a function after a specified delay (number of milliseconds)
// setTimeout(callback, delayinms)

setTimeout(() => {
    console.log("This message will be displayed after 5 seconds");
}, 5000);

const timerId = setTimeout(() => {
    console.log("hello");
}, 5000);

clearTimeout(timerId); // cancel the timeout before it executes

// setInterval() - execute a function repeatedly at specified intervals (number of milliseconds)
// setInterval(callback, delayinms)

const intervalId = setInterval(() => {
    console.log("This message will be displayed every 3 seconds");
}, 3000);

setTimeout(() => {
    clearInterval(intervalId); // cancel the interval after 10 seconds
    console.log("Interval cleared");
}, 15000);


// you have one button and on click of that button you have to show a counter which will increase by 1 every second 
// and when you click the button again the counter should stop and show the count at that time. BUILD A STOPWATCH

// create a div and give it a color, after 5s change the color of the div to red and after 10s change the color of the div to blue and after 15s change the color of the div to green   
// and after 20s change the color of the div to yellow and after 25s change the color of the div to pink