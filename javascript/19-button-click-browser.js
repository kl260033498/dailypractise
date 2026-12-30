const btn = document.createElement("button");
btn.textContent = "Click me";
btn.addEventListener("click", () => alert("Clicked!"));
document.body.appendChild(btn);
