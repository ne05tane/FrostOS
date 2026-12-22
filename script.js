
function updateTime() {
    var currentTime = new Date().toLocaleString();

    var timeText = document.querySelector("#timeElement");

    timeText.innerHTML = currentTime
}
setInterval(updateTime, 1000)



//MAKE STUFF DRAGGABLE:-

dragElement(document.getElementById("start"));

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

// open and close window

var startScreen = document.querySelector("#start")

function closeWindow() {
    startScreen.style.display = "none";
}

function openWindow() {
    startScreen.style.display = "flex";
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