let h1 = document.querySelector("h1");
window.addEventListener("keydown", function(x){
    if(x.key === " "){
        h1.textContent = "SPC"
    } else {
    h1.textContent = x.key;
    }
})