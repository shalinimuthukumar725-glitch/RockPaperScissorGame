// import { useEffect, useState } from 'react'
// import { useReducer } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// const initialState = {
//   player:"",
//   computer:"",
//   result:""
// };
 
// function reducer(state,action){

//    switch (action.type) {

//     case "GAME":

//       const arr = ["Rock", "Paper", "Scissors"];

//       const random =
//         arr[Math.floor(Math.random() * arr.length)];

//       let result = "";

//       if (action.payload === random) {
//         result = "draw";
//       }

//       else if (
//         (action.payload === "Rock" &&
//           random === "Scissors") ||

//         (action.payload === "Paper" &&
//           random === "Rock") ||

//         (action.payload === "Scissors" &&
//           random === "Paper")
//       ) {
//         result = "player win";
//       }

//       else {
//         result = "computer win";
//       }

//       return {
//         player: action.payload,
//         computer: random,
//         output: result
//       };

//     default:
//       return state;
//   }
// };

// function App() {  
//  const obj = {
//     Rock: "public/rock.png",
//     Paper: "public/paper.png",
//     Scissors: "public/scissor.png"
//   };

//   // useReducer
//   const [state, dispatch] = useReducer(
//     reducer,
//     initialState
//   );

//   return (
//     <>
//     <h1>Rock  Paper scissor</h1>
//    <div className='box'>
    
//     <div className='input'>
//       <div>
//         {state.player && <img src={obj[state.player]} alt="this is my pic" /> }
//       </div>
//       <div>
//         {state.player && <img src={obj[state.computer]} alt="this is my pic" /> }
//       </div>
     
//     </div>
//      <h1 id='out'>{state.output}</h1>
//      <img src="./rock.png" alt=""  style={{width:"100px",
//       height:"100px",borderRadius:"50%"}} onClick={()=> dispatch({
//               type: "GAME",
//               payload: "Rock"
//             })} className='result one' />

//      <img src="./paper.png" alt=""  style={{width:"100px",
//       height:"100px",borderRadius:"50%"}}  onClick={()=> dispatch({
//               type: "GAME",
//               payload: "Paper"
//             })} className='result' />

//      <img src="./scissor.png" alt=""  style={{width:"100px",
//       height:"100px",borderRadius:"47%",}} onClick={()=> dispatch({
//               type: "GAME",
//               payload: "Scissors"
//             })} className='result'/> 
//    </div>
  

//     </>
//   )
// }

// export default App

// import { useReducer, useState } from 'react'
// import './App.css'

// const initialState = {
//   player: "",
//   computer: "",
//   result: "",
//   playerScore: 0,
//   computerScore: 0
// };

// const CHOICES = ["Rock", "Paper", "Scissors"];

// const IMAGES = {
//   Rock: "https://cdn-icons-png.flaticon.com/512/3210/3210943.png",
//   Paper: "https://cdn-icons-png.flaticon.com/512/3210/3210906.png",
//   Scissors: "https://cdn-icons-png.flaticon.com/512/3210/3210922.png"
// };

// function reducer(state, action) {
//   switch (action.type) {
//     case "PLAY":
//       const random = CHOICES[Math.floor(Math.random() * CHOICES.length)];
//       let result = "";

//       if (action.payload === random) {
//         result = "It's a Draw!";
//       } else if (
//         (action.payload === "Rock" && random === "Scissors") ||
//         (action.payload === "Paper" && random === "Rock") ||
//         (action.payload === "Scissors" && random === "Paper")
//       ) {
//         result = "You Win!";
//       } else {
//         result = "Computer Wins!";
//       }

//       return {
//       ...state,
//         player: action.payload,
//         computer: random,
//         result: result,
//         playerScore: result === "You Win!"? state.playerScore + 1 : state.playerScore,
//         computerScore: result === "Computer Wins!"? state.computerScore + 1 : state.computerScore
//       };

//     case "RESET":
//       return initialState;

//     default:
//       return state;
//   }
// }

// function App() {
//   const [state, dispatch] = useReducer(reducer, initialState);
//   const [animating, setAnimating] = useState(false);

//   const handlePlay = (choice) => {
//     if (animating) return;
//     setAnimating(true);

//     // flip animation ku class add
//     document.querySelector('.player-img').classList.add('flip');
//     document.querySelector('.computer-img').classList.add('flip');

//     setTimeout(() => {
//       dispatch({ type: "PLAY", payload: choice });
//       document.querySelector('.player-img').classList.remove('flip');
//       document.querySelector('.computer-img').classList.remove('flip');
//       setAnimating(false);
//     }, 600);
//   };

//   return (
//     <div className="game-container">
//       <h1 className="game-title">Rock Paper Scissors</h1>

//       {/* SCORE BOARD */}
//       <div className="score-board">
//         <div className="score-card player">
//           <p>You</p>
//           <h2>{state.playerScore}</h2>
//         </div>
//         <div className="vs">VS</div>
//         <div className="score-card computer">
//           <p>Computer</p>
//           <h2>{state.computerScore}</h2>
//         </div>
//       </div>

//       {/* BATTLE AREA */}
//       <div className="battle-area">
//         <div className="player-zone">
//           <h3>Your Choice</h3>
//           {state.player? (
//             <img src={IMAGES[state.player]} alt={state.player} className="choice-img player-img" />
//           ) : (
//             <div className="placeholder">?</div>
//           )}
//         </div>

//         <div className="result-zone">
//           <h2 className={`result-text ${state.result.includes("Win")? "win" : state.result.includes("Computer")? "lose" : "draw"}`}>
//             {state.result || "Choose One"}
//           </h2>

//           {state.result && (
//             <button className="reset-btn" onClick={() => dispatch({ type: "RESET" })}>
//               Reset Game
//             </button>
//           )}
//         </div>

//         <div className="computer-zone">
//           <h3>Computer</h3>
//           {state.computer? (
//             <img src={IMAGES[state.computer]} alt={state.computer} className="choice-img computer-img" />
//           ) : (
//             <div className="placeholder">?</div>
//           )}
//         </div>
//       </div>

//       {/* CHOICE BUTTONS */}
//       <div className="choices">
//         {CHOICES.map((item) => (
//           <button
//             key={item}
//             className="choice-btn"
//             onClick={() => handlePlay(item)}
//             disabled={animating}
//           >
//             <img src={IMAGES[item]} alt={item} />
//             <span>{item}</span>
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;
import { useReducer, useState } from 'react'
import './App.css'

const initialState = {
  player: "",
  computer: "",
  result: "",
  playerScore: 0,
  computerScore: 0
};

const CHOICES = ["Rock", "Paper", "Scissors"];

const IMAGES = {
  Rock: "/rock.png",
  Paper: "/paper.png",
  Scissors: "/scissor.png"
};

function reducer(state, action) {
  switch (action.type) {
    case "PLAY":
      const random = CHOICES[Math.floor(Math.random() * CHOICES.length)];
      let result = "";

      if (action.payload === random) {
        result = "It's a Draw!";
      } else if (
        (action.payload === "Rock" && random === "Scissors") ||
        (action.payload === "Paper" && random === "Rock") ||
        (action.payload === "Scissors" && random === "Paper")
      ) {
        result = "You Win!";
      } else {
        result = "Computer Wins!";
      }

      return {
     ...state,
        player: action.payload,
        computer: random,
        result: result,
        playerScore: result === "You Win!"? state.playerScore + 1 : state.playerScore,
        computerScore: result === "Computer Wins!"? state.computerScore + 1 : state.computerScore
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [animating, setAnimating] = useState(false);

  const handlePlay = (choice) => {
    if (animating) return;
    setAnimating(true);

    // 0.6s animation wait pannitu aprom result update aagum
    setTimeout(() => {
      dispatch({ type: "PLAY", payload: choice });
      setAnimating(false);
    }, 600);
  };

  return (
    <div className="game-container">
      <h1 className="game-title">Rock Paper Scissors</h1>

      {/* SCORE BOARD */}
      <div className="score-board">
        <div className="score-card player">
          <p>You</p>
          <h2>{state.playerScore}</h2>
        </div>
        <div className="vs">VS</div>
        <div className="score-card computer">
          <p>Computer</p>
          <h2>{state.computerScore}</h2>
        </div>
      </div>

      {/* BATTLE AREA */}
      <div className="battle-area">
        <div className="player-zone">
          <h3>Your Choice</h3>
          {state.player? (
            <img
              src={IMAGES[state.player]}
              alt={state.player}
              className={`choice-img ${animating? 'flip' : ''}`}
            />
          ) : (
            <div className="placeholder">?</div>
          )}
        </div>

        <div className="result-zone">
          <h2 className={`result-text ${
            state.result.includes("Win")? "win" :
            state.result.includes("Computer")? "lose" :
            state.result.includes("Draw")? "draw" : ""
          }`}>
            {state.result || "Choose One"}
          </h2>

          {state.result && (
            <button className="reset-btn" onClick={() => dispatch({ type: "RESET" })}>
              Reset Game
            </button>
          )}
        </div>

        <div className="computer-zone">
          <h3>Computer</h3>
          {state.computer? (
            <img
              src={IMAGES[state.computer]}
              alt={state.computer}
              className={`choice-img ${animating? 'flip' : ''}`}
              style={{animationDelay: '0.3s'}}
            />
          ) : (
            <div className="placeholder">?</div>
          )}
        </div>
      </div>

      {/* CHOICE BUTTONS */}
      <div className="choices">
        {CHOICES.map((item) => (
          <button
            key={item}
            className="choice-btn"
            onClick={() => handlePlay(item)}
            disabled={animating}
          >
            <img src={IMAGES[item]} alt={item} />
            <span>{item}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;