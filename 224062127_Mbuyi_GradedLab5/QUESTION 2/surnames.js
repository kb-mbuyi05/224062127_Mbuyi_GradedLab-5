function blendSurname() {
  const surname = document.getElementById("surname").value.trim();
  const font = document.getElementById("font").value;
  const position = document.querySelector("input[name='pos']:checked").value;
  const color = document.getElementById("color").value;
  const fontSize = document.getElementById("font-size").value || 16;

  //This clears the previous input
  const output = document.getElementById("output");
  output.innerHTML = "";

  [...surname].forEach((char, index) => {
    const span = document.createElement("span");
    span.textContent = char;
    span.style.fontFamily = font;
    span.style.color = color;
    span.style.fontSize = fontSize + "px";
    
    if (position === "seq") {
    span.style.position = "absolute";
    span.style.left = (15 * (index + 1)) + "px";
    span.style.top = (15 * (index + 1)) + "px";
    }
    else if (position === "rev") {
    span.style.position = "absolute";
    span.style.left = (15 * (surname.length - index)) + "px";
    span.style.top = (15 * (surname.length - index)) + "px";
    }
    else if (position === "rand") {
    span.style.position = "absolute";
    span.style.left = Math.floor(Math.random() * 300) + "px";
    span.style.top = Math.floor(Math.random() * 100) + "px";
    }
    
    output.appendChild(span);
  });
}

//Apply custom styles
function applyStyles() {
  const color = document.getElementById("color").value;
  const fontSize = document.getElementById("font-size").value || 16;
  const output = document.getElementById("output");
  output.style.color = color;
  output.style.fontSize = fontSize + "px";
}

//These are event listeners to listen to the click of the buttons
document.getElementById("blend-btn").addEventListener("click", blendSurname);
document.getElementById("apply-style-btn").addEventListener("click", applyStyles);