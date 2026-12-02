let playerscore=0;
let machinescore=0;

const buttons = document.querySelectorAll("#buttons button");
const rounds = document.querySelector("#round-message");
const display = document.querySelector("#score-display");
const winner = document.querySelector("#winner-announcement");

function random(playerchoice){
    if(playerscore>=5 || machinescore>=5){
        return;
    }
    const choices=['rock','scissors','paper'];
    const machinechoice =choices[Math.floor(Math.random()*choices.length)];
const arr={
        rock:'scissors',
        paper:'rock',
        scissors:'paper'

    }
    if(playerchoice==machinechoice){
        rounds.textContent=`Round tied. Both chose ${playerchoice}`;
    }
    
    else if(arr[playerchoice]==machinechoice){
         playerscore++;
          rounds.textContent= `You beat machine ${playerchoice} beats ${machinechoice}`;
       
    }else{
         machinescore++;
        rounds.textContent= ` machine beat you ${machinechoice} beats ${playerchoice}`;
       
    }
    display.textContent = `Player: ${playerscore} || ${machinescore}`;
checkWinner();
}

function checkWinner(){
    if( playerscore==5){
        winner.textContent=`Player won the game . You reached 5 point first`;
    }
    else if(machinescore==5){
        winner.textContent=`Machine won the game . You reached 5 point first`;
        disableButtons();
    }
   
}
function disableButtons(){
    buttons.forEach(button=>{
        button.disabled=true;
    });
}
buttons.forEach(button=>{
    button.addEventListener('click',()=>{
        random(button.id);
    });
});



 



