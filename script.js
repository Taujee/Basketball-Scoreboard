let homeScore = 0;
let guestScore = 0;

function homeplus1(){
    homeScore = homeScore + 1;
    document.getElementById("homeScore").textContent = homeScore; 

}
function homeplus2(){
    homeScore = homeScore + 2;
    document.getElementById("homeScore").textContent = homeScore; 
}
function homeplus3(){
    homeScore = homeScore + 3;
    document.getElementById("homeScore").textContent = homeScore; 
}
function guestplus1(){
    guestScore = guestScore + 1;
    document.getElementById("guestScore").textContent = guestScore; 

}
function guestplus2(){
    guestScore = guestScore + 2;
    document.getElementById("guestScore").textContent = guestScore; 
}
function guestplus3(){
    guestScore = guestScore + 3;
    document.getElementById("guestScore").textContent = guestScore; 
}

function reset(){
    homeScore = 0;
    guestScore = 0;
    document.getElementById("homeScore").textContent = homeScore;
    document.getElementById("guestScore").textContent = guestScore;
}