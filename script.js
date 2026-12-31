
function updateTime() {
    var currentTime = new Date().toLocaleString();

    var timeText = document.querySelector("#timeElement");

    timeText.innerHTML = currentTime
}
setInterval(updateTime, 1000)


//MAKE STUFF DRAGGABLE:-

dragElement(document.getElementById("start"))
dragElement(document.getElementById("FirstApp"))
dragElement(document.getElementById("Notes"))
dragElement(document.getElementById("Terminal"))

function dragElement(element) {
    var initialX = 0;
    var initialY =  0;
    var currentX = 0;
    var currentY = 0;

    if (document.getElementById(element.id + "header")) {
        (document.getElementById(element.id + "header")).onmousedown = startDragging;
    } else{
        element.onmousedown = startDragging;
    }

    function startDragging(e) {
        e.preventDefault();

        // Without this, dragElement() will not work if the element has been transformed before (see CSS). 

        if (element.style.transform !== "none") {
            const rect = element.getBoundingClientRect();
            element.style.left = rect.left + "px";
            element.style.top = rect.top + "px";
            element.style.transform = "none";
        }
        
        // gets mouse cursor position when starting to drag
        initialX = e.clientX;   
        initialY = e.clientY;

        document.onmouseup = stopDragging;
        document.onmousemove = dragElement;
    }

    function dragElement(e) {
        e.preventDefault();

        currentX = initialX - e.clientX;
        currentY = initialY - e.clientY;
        initialX = e.clientX;
        initialY = e.clientY;

        element.style.top = (element.offsetTop - currentY) + "px";
        element.style.left = (element.offsetLeft - currentX) + "px";    
    }

    function stopDragging() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}

// open and close 

var startScreen = document.querySelector("#start")

//func to open and close stuff, passed as parameter to event listeners

function closeWindow(el) {
    el.style.display = "none";
}

function openWindow(el) {
    el.style.display = "flex";
}


//open and close buttons

var startScreenClose = document.querySelector("#startclose")

var startScreenOpen = document.querySelector("#startopen")

startScreenClose.addEventListener("click", function() {
    closeWindow(startScreen);
});

startScreenOpen.addEventListener("click", function() {
    openWindow(startScreen);
});

//apps

var appWindow = document.querySelector("#FirstApp")
var appWindowClose = document.querySelector("#AppClose")

appWindowClose.addEventListener("click", () => closeWindow(appWindow));
document.getElementById("AppIcon").addEventListener("click", () => openWindow(appWindow));

var noteWindow = document.querySelector("#Notes")
var appNoteClose = document.querySelector("#noteClose")

appNoteClose.addEventListener("click", () => closeWindow(noteWindow));
document.getElementById("NotesIcon").addEventListener("click", () => openWindow(noteWindow));


var terminalWindow = document.querySelector("#Terminal")
var appTerminalClose = document.querySelector("#terminalClose")

appTerminalClose.addEventListener("click", () => closeWindow(terminalWindow));
document.getElementById("terminalIcon").addEventListener("click", () => openWindow(terminalWindow));

// snowglobe shakey 

const globe = document.querySelector("#globe");
const button = document.querySelector("#shake");
const message = document.querySelector("#message");   

const messages = [
  "you are someone's favourite person to sit next to.",
  "the thing you are building counts, even half finished.",
  "you are allowed to be a beginner for as long as you need.",
  "someone is going to love what you make with this.",
  "hot chocolate tastes better after a hard day. you've earned one.",
  "you ask good questions. that is the whole skill.",
];

button.addEventListener("click", () => {
  globe.classList.add("shaking");
  setTimeout(() => globe.classList.remove("shaking"), 600);

  const pick = Math.floor(Math.random() * messages.length);
  message.textContent = messages[pick];

});

//audio player

const music = document.getElementById('music');
const toggle = document.getElementById('toggle');
const volume = document.getElementBYId('volume');

toggle.addEventListener('click', () => {
  if (music.paused) {
    music.play();
    toggle.textContent = '⏸';
  } else {
    music.pause();
    toggle.textContent = '▶';
  }
});

volume.addEventListener('input', () => {
    music.volume = volume.value;
});