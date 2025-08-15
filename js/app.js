/*-------------------------------- Constants --------------------------------*/
const state = {
  boredom: 0,
  hunger: 0,
  sleepiness: 0
};


/*---------------------------- Variables (state) ----------------------------*/

let timer = null
let gameOver= false 

/*------------------------ Cached Element References ------------------------*/
const boredomStatEl = document.querySelector(`#boredom-stat`);
console.log(boredomStatEl)

const hungerStatEl = document.querySelector(`#hunger-stat`);
console.log(hungerStatEl)

const sleepinessStatEl = document.querySelector(`#sleepiness-stat`);
console.log(sleepinessStatEl)


const gameMessageEl = document.querySelector('#message')
console.log(gameMessageEl)

const resetBtnEl = document.querySelector('#restart');

const playBtnEl  = document.querySelector('#play');

const feedBtnEl  = document.querySelector('#feed');

const sleepBtnEl = document.querySelector('#sleep');


/*-------------------------------- Functions --------------------------------*/

const init =()=>{
    resetBtnEl.classList.add('hidden');
  gameMessageEl.classList.add('hidden');
  state.boredom=0;
  state.hunger=0
  state.sleepiness=0
 
   if (timer) clearInterval(timer);        // ← clear old interval if restarting
  gameOver = false;
  
   render();                               
  timer = setInterval(runGame, 2000);
}

const runGame =()=>{
    updateStates()
    checkGameOver()
    render()
}

const render=()=>{
  boredomStatEl.textContent     = Math.floor(state.boredom);
  hungerStatEl.textContent      = Math.floor(state.hunger);
  sleepinessStatEl.textContent  = Math.floor(state.sleepiness);
    if (gameOver){
        clearInterval(timer)
        resetBtnEl.classList.remove("hidden");
        gameMessageEl.classList.remove('hidden');  
    }
}


const updateStates=()=>{
   state.boredom += Math.random() * 3;
   state.hunger += Math.random() * 3;
   state.sleepiness += Math.random() * 3;

  
}

const checkGameOver=()=>{
   Object.keys(state).forEach(key=>{

    if (state[key] >= 10){
        gameOver= true
    }
   }

   )
}

const playBtnClick =()=>{
    state.boredom=0
    render()
}

const feedBtnClick =()=>{
    state.hunger=0
    render()
}

const sleepBtnClick =()=>{
    state.sleepiness=0
    render()
}
/*----------------------------- Event Listeners -----------------------------*/

playBtnEl.addEventListener('click', playBtnClick);
feedBtnEl.addEventListener('click', feedBtnClick);
sleepBtnEl.addEventListener('click', sleepBtnClick);

// ///Minimum Requirements
// Display three buttons when the page is initially displayed.
// Display three stats that randomly increment a value between 0 and 3 at a set interval.
// A player can click a button to set the corresponding stat to 0.
// Include loss logic and display a message when the player has lost.
// Provide a Play Again button that will reset the game.
// Items of note

init()