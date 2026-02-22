// button pressed
var numberOfDrumButtons = document.querySelectorAll(".drum").length
for(let i = 0 ; i < numberOfDrumButtons ; i++){

        document.querySelectorAll(".drum")[i].addEventListener("click",function(){

            addSound(this.innerHTML);
            animation(this.innerHTML);

        });

}
// keyboard pressed
document.addEventListener("keypress",function(event){

    addSound(event.key);
    animation(event.key)

})
// sound
function addSound(key){
    switch(key){
        case "w":
            var tom1=new Audio("./sounds/tom-1.mp3");
            tom1.play();
            break;
        case "a":
            var tom1=new Audio("./sounds/tom-2.mp3");
            tom1.play();
            break;
        case "s":
            var tom1=new Audio("./sounds/tom-3.mp3");
            tom1.play();
            break;
        case "d":
            var tom1=new Audio("./sounds/tom-4.mp3");
            tom1.play();
            break;
        case "j":
            var tom1=new Audio("./sounds/snare.mp3");
            tom1.play();
            break;
        case "k":
            var tom1=new Audio("./sounds/crash.mp3");
            tom1.play();
            break;
        case "l":
            var tom1=new Audio("./sounds/kick-bass.mp3");
            tom1.play();
            break;
    }
}
// animation
function animation(currentKey){
    var active=document.querySelector("." + currentKey)
    active.classList.add("pressed")
    setTimeout(function(){
        active.classList.remove("pressed")
    },100)
}