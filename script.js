let btn1 = document.getElementById("button1");
let btn2 = document.getElementById("button2");
let body = document.querySelector("body");
let copydiv = document.querySelector(".copycode");
btn1.addEventListener("click", handlebutton1);
btn2.addEventListener("click", handlebutton2);

copydiv.addEventListener("click",()=>{
    navigator.clipboard.writeText(copydiv.innerHTML);
    alert("copy successful")
})
let rgb1 = "#000";
let rgb2 = "#fff";

function hexavalues() {
  let hexavalues = "0123456789abcdef";
  let colors = "#";
  for (let i = 0; i < 6; i++) {
    colors = colors + hexavalues[Math.floor(Math.random() * 16)];
  }
  return colors;
}

function handlebutton1() {
  rgb1 = hexavalues();
  //   console.log(rgb1);
  body.style.backgroundImage = `linear-gradient(to right,${rgb1},${rgb2}`;
  copydiv.innerHTML = `background-image:  linear-gradient ( to right,
${rgb1} , ${rgb2})`;
  btn1.innerText = rgb1;
  btn1.style.backgroundColor=rgb1;
}
function handlebutton2() {
  rgb2 = hexavalues();
  //   console.log(rgb2);
  body.style.backgroundImage = `linear-gradient(to right,${rgb1},${rgb2}`;
  copydiv.innerHTML = `background-image:  linear-gradient ( to right,
${rgb1} , ${rgb2})`;
  btn2.innerText = rgb2;
  btn2.style.backgroundColor= rgb2;
}


