let display = document.getElementById("display");

// input
function append(value){
  if(display.innerText === "0"){
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

// clear
function clearDisplay(){
  display.innerText = "0";
}

// backspace
function backspace(){
  let text = display.innerText;
  if(text.length === 1){
    display.innerText = "0";
  } else {
    display.innerText = text.slice(0,-1);
  }
}

// calculate
function calculate(){
  try{
    display.innerText = eval(display.innerText);
  } catch{
    display.innerText = "Error";
  }
}

// keyboard support
document.addEventListener("keydown",(e)=>{
  if(!isNaN(e.key) || "+-*/().".includes(e.key)){
    append(e.key);
  }
  if(e.key === "Enter") calculate();
  if(e.key === "Backspace") backspace();
  if(e.key === "Escape") clearDisplay();
});

// theme toggle
document.getElementById("themeBtn").addEventListener("click",()=>{
  document.body.classList.toggle("light");
});