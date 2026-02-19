const readline = require('readline');

const rl = readline.createInterface({
  input:process.stdin,
  output: process.stdout
});

console.log("Welcome to the Number Guessing Game!\nI'm thinking of a number between 1 and 100.\n");

function askQuestion(query){
  return new Promise((resolve)=>{
    rl.question(query,resolve);
  });
}

async function askGuess(){
  try{
    let choiceInput= await askQuestion("Please select the difficulty level:\n1. Easy (10 chances)\n2. Medium (5 chances)\n3. Hard (3 chances)\n");
    let choice=parseInt(choiceInput);

    let chances = 0;
    if (choice === 1) {
        chances = 10;
        console.log("Great! You have selected the Easy difficulty level.\n");
      } else if (choice === 2) {
        chances = 5;
        console.log("Great! You have selected the Medium difficulty level.\n");
      } else if (choice === 3) {
        chances = 3;
        console.log("Great! You have selected the Hard difficulty level.\n");
      } else {
        chances = 5;
        console.log("Invalid choice! Defaulting to Medium difficulty.\n");
      }
      console.log(`Let's start the game! You have ${chances} chances.\n`);

      const rnum = Math.floor(Math.random() * 100) + 1;

      for(let i=1;i<=chances;i++){
        let ans = await askQuestion("Enter your guess: ");
        guess=parseInt(ans);
        if (Number.isNaN(guess)) {
          console.log('Please enter a valid number.\n');
          // don't count invalid input as an attempt
          i--;
          continue;
        }
        if (guess === rnum) {
          console.log(`Congratulations! You guessed the correct number in ${i} attempts.`);
          rl.close();
          return;
        }

        if (guess < rnum) {
          console.log(`Incorrect! The number is greater than ${guess}.\n`);
        } else {
          console.log(`Incorrect! The number is less than ${guess}.\n`);
        }
      }
      console.log(`\nGame Over! The number was ${rnum}`);
      rl.close();
  }
  catch(e){
    console.error("error: ",e);
    rl.close();
  }
}

askGuess();
