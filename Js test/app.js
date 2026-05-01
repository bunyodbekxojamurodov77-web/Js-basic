// let text = prompt("Isim kiriting:");

// alert("Assalomu alaykum " + text);

for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

let arry = ["macbook", "asus", "lenova", "acer", "viktus"];

for (let j = 0; j < arry.length; j++) {
    console.log(arry[j]);
}

let texts = document.getElementById("texts");
let btn = document.getElementById("btn");

btn.onclick = function () {
    if (texts.innerHTML === "Salom dunyo!") {
        texts.innerHTML = "Hello world!";
    } else if (texts.innerHTML === "Hello world!") {
        texts.innerHTML = "Salom dunyo!";
    }
}

let btn2 = document.getElementById("btn2");
let input = document.getElementById("input");
let element = document.getElementById("text");

btn2.onclick = function () {
    if (input.value === "") {
        element.innerHTML = "...";
    } else {
        element.innerHTML = input.value;
    }
}

let body = document.getElementById("body");

input.onkeydown = function(event) {
    if(event.key === "Enter") {
        btn2.click();
    }
}

// Dark/Light mode

let dark = document.getElementById("dark");
let light = document.getElementById("light");

dark.onclick = function() {
    body.style.backgroundColor = "black";
}

light.onclick = function() {
    body.style.backgroundColor = "white";
}