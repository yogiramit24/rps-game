const prompt = require("prompt-sync")();
let playerscore=0;
let machinescore=0;
function random(playerchoice){
    const choices=['rock','scissors','paper'];
    const machinechoice =choices[Math.floor(Math.random()*choices.length)];

    if(playerchoice==machinechoice){
        return `Round Tied" ${playerchoice} ${machinechoice}`;
    }
    const arr={
        rock:'scissors',
        paper:'rock',
        scissors:'paper'

    }
    if(arr[playerchoice]==machinechoice){
         playerscore++;
          return `You win! ${playerchoice} beats ${machinechoice}.`;
       
    }else{
         machinescore++;
        return `You lost! ${machinechoice} beats ${playerchoice}.`;
       
    }

}
while (true) {
  const playerchoice = prompt("Enter rock, paper, or scissors (or 'quit' to stop):");

  if (playerchoice === 'quit') {
    console.log("Game over!");
    break;
  }

  console.log(random(playerchoice));
  console.log("Your score:"+playerscore);
console.log("My score:"+machinescore);
}


