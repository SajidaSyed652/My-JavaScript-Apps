//event logic
let btnValue = document.getElementById("demo");
let infoValue = document.getElementById("info");
let uname = document.getElementById("fname");
let uValue = document.getElementById("sample");
function first() {
  alert("Hi");
}
function second() {
  alert("Hello");
}
const overlogic = () => {
  infoValue.style.color = "blue";
};
const outlogic = () => {
  infoValue.style.color = "";
};
const unameValue = () => {
  let nameValue = uname.value;
  uValue.textContent = nameValue;
};
//btnValue.onclick = first();
//btnValue.onclick = second();
//addeventlistener()
btnValue.addEventListener("click", first);
btnValue.addEventListener("click", second);
infoValue.addEventListener("mouseover", overlogic);
infoValue.addEventListener("mouseout", outlogic);
uname.addEventListener("input", unameValue);
