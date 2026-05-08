console.log("Make a joke site")

const jokes = [
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "How many programmers does it take to change a lightbulb? None, that's a hardware problem.",
    "A SQL query walks into a bar, walks up to two tables, and asks... Can I join you?",
    "  I'm reading a book on anti-gravity, and it's impossible to put down",
    "Parallel lines have so much in common; it's a shame they'll never meet",
    "I used to play piano by ear, but now I use my hands",
    "A skeleton walked into a bar and ordered a beer... and a mop",
    "I broke my finger last week, but on the other hand, I'm okay",
    "Parallel lines have so much in common — its a shame theyll never meet.",
    "I told my computer I needed a break, and it said “No problem, Ill go to sleep.”"



];

// Get a random joke
const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];

let inner = document.querySelector(".inner")
window.onload = function () {

    inner.innerHTML = randomJoke;
};