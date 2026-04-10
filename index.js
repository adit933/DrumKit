for (var i = 0; i < document.querySelectorAll("button").length; i++) {
    document.querySelectorAll("button")[i].addEventListener("click", handleClick);
}

function handleClick() {
    var audio;
    switch (this.innerHTML) {
        case "w":
            audio = new Audio("./sounds/tom-1.mp3");
           
            break;

        case "a":
            audio = new Audio("./sounds/tom-2.mp3");
            break;

        case "s":
            audio = new Audio("./sounds/tom-3.mp3");
            break;

        case "d":
            audio = new Audio("./sounds/tom-4.mp3");
            break;

        case "j":
            audio = new Audio("./sounds/crash.mp3");
            break;

        case "k":
            audio = new Audio("./sounds/kick-bass.mp3");
            break;

        case "l":
            audio = new Audio("./sounds/snare.mp3");
            break;
    }

     audio.play();

     buttonAnimation(this.innerHTML);
}

document.addEventListener("keypress",function(event){

    var audio;
    switch(event.key)
    {
        case "w":
            audio = new Audio("./sounds/tom-1.mp3");
            audio.play();
        break;

        case "a":
            audio = new Audio("./sounds/tom-2.mp3");
            audio.play();
        break;

        case "s":
            audio = new Audio("./sounds/tom-3.mp3");
            audio.play();
        break;

        case "d":
            audio = new Audio("./sounds/tom-4.mp3");
            audio.play();
        break;

        case "j":
            audio = new Audio("./sounds/crash.mp3");
            audio.play();
        break;

        case "k":
            audio = new Audio("./sounds/kick-bass.mp3");
            audio.play();
        break;

        case "l":
            audio = new Audio("./sounds/snare.mp3");
            audio.play();
        break;
    }

    buttonAnimation(event.key);

})

function buttonAnimation(h)
{
    var el = document.querySelector("." + h);
    el.classList.add("pressed");

    setTimeout(() => {
        el.classList.remove("pressed");
    }, 100);
}


/*
actually what happens during adding an event listener
function addAnotherEventListener(typeOfEvent , callback)
{
    var eventThatHappened = {
    
    eventType : "keypress",
    duration : 2,
    key : "p"
    }

    if(eventThatHappened.eventType === typeOfEvent)
    {
        callBack(eventThatHappened);
    }

}


addAnotherEventListener("keyPress",function(event){

    console.log(event);
})
*/