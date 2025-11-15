// This file contains JavaScript code for the web page. 
// It handles interactivity and dynamic content.

document.addEventListener('DOMContentLoaded', () => {
    console.log('Web page is fully loaded and ready for interaction.');

    // Example: Add an event listener to a button
    const button = document.getElementById('myButton');
    if (button) {
        button.addEventListener('click', () => {
            alert('Button was clicked!');
        });
    }
});