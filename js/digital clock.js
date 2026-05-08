
console.log("lets make it digital!")

setInterval(() => {
  let time = new Date().toLocaleTimeString('en-US');
  let clock = document.querySelector(".clock p")
  clock.innerHTML = time
}, 1000);



