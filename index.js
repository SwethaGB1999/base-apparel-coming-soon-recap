const email=document.querySelector("input");
const form=document.getElementById('form');
const formButton=document.querySelector("button");
const errorMessage=document.querySelector(".err-message");
const errorIcon=document.querySelector(".err-icon");


const rejex= /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

formButton.addEventListener("click",(e)=>{
    e.preventDefault();
    if(!rejex.test(email.value)){
        errorMessage.classList.remove("hide");
        errorIcon.classList.remove("hide");
        email.style.borderColor="hsl(0, 93%, 68%)";
    }else{
        
        console.log('email is valid.');
        resetVisuals();

    }
});

function resetVisuals(){
        errorMessage.classList.add("hide");
        errorIcon.classList.add("hide");
        email.style.borderColor="";
}