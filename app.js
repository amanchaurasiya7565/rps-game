let userScore = 0;
let compScore = 0;
const msg = document.querySelector("#msg");
const choices = document.querySelectorAll(".choice");
const userScorePara=document.querySelector("#userScore");
const compScorePara=document.querySelector("#compScore");
const genCompChoice = () =>{
    //rock, paper ,scissor
    let options =["rock","paper","scissor"];
   const randIdx = Math.floor(Math.random() * 3);
   return options[randIdx];
}
const drawGame=  () => {
    console.log("Game is draw");
     msg.innerText ="Game is draw. Play again";
     msg.style.backgroundColor = "rgb(4, 4, 73)";
}
const showWinner = (userWin,userChoice,compChoice)=> {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText =`You win!  Your${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        compScorePara.innerText = compScore;
         msg.innerText =`You lose ${compChoice} beats your ${userChoice}`;
         msg.style.backgroundColor = "red";
    }
}
const playGame = (userChoice)=>{
        console.log("user choice = ",userChoice);
        //generate comp choice
        const compChoice = genCompChoice();
         console.log("comp Choice = ",compChoice);

         if(userChoice===compChoice){
            drawGame();
         }
         else{
            let userWin = true;
            if(userChoice==="rock"){
                userWin = compChoice === "paper"? false : true;
            }
            else if(userChoice==="paper"){
                userWin=compChoice==="scissor" ? false : true;
            }else{
                userWin= compChoice==="rock" ? false : true;
            }
            showWinner(userWin,userChoice,compChoice);
         }
};
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
       const userChoice = choice.getAttribute("id");
      playGame(userChoice);

    });
});
