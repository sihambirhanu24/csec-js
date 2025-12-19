const h1 = document.getElementById("h1");
const toggle = document.getElementById("toggle");


let ON = false;

toggle.addEventListener("click" , function(){
    ON = !ON;
    if(ON===false){
        h1.textContent="ON";
        
    }
    else{
        h1.textContent ="OFF";
      
    }
})