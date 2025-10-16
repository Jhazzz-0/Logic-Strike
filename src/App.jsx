import React, { useEffect, useState } from "react";
import { nextQuestion, checkAnswer } from "./questions";


// ----- Config -----
const MODES = [
  { key: "conj", label: "Conjuntos" },
  { key: "rel",  label: "Relaciones" },
  { key: "func", label: "Funciones" },
  { key: "indu", label: "Inducción" },
];
const START_LIVES = 3;
const START_TIME  = 30;


// ----- UI helpers -----
function Hearts({ n }) {
  return <span className="lives">{n > 0 ? "❤️".repeat(n) : "💀"}</span>;
}

function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
        <div className="actions">
          <button className="btn secondary" onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </div>
  );
}


// Subpantalla para configurar jugadores
function PlayersSetup({ onStart, onBack }) {
  const [count, setCount] = useState(2);
  const [names, setNames] = useState(Array.from({ length: 2 }, (_, i) => `Jugador ${i + 1}`));

  useEffect(() => {
    setNames(Array.from({ length: count }, (_, i) => `Jugador ${i + 1}`));
  }, [count]);

  return (
    <div className="card">
      <h2>¿Cuántos jugadores?</h2>

      <div className="row">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className="badge" onClick={() => setCount(i + 1)}>
            {i + 1}
          </span>
        ))}
      </div>
      
      <div className="menu">
  {names.map((n, i) => (
    <div key={i}>
      <input
        className="input"
        value={n}
        maxLength={15} // límite de 15 caracteres
        onChange={(e) => {
          const value = e.target.value.slice(0, 20); // evita pasarse de 15
          setNames((ns) => ns.map((x, ix) => (ix === i ? value : x)));
        }}
      />
      {n.length >= 15 && (
        <p style={{ color: "orange", fontSize: 14, margin: "4px 0 0" }}>
          Máximo 15 caracteres
        </p>
      )}
    </div>
  ))}
</div>

      <div className="menu">
        <button className="btn" onClick={() => onStart(names)}>NEXT</button>
        <button className="btn secondary" onClick={onBack}>Volver</button>
      </div>
    </div>
  );
}

// Musica añadi esto 
let bgMusic;

function startMusic() {
  if (!bgMusic) {
    bgMusic = new Audio("/ok.mp3");
    bgMusic.loop = true;
    bgMusic.volume = 0.4;
  }

  if (bgMusic.paused) {
    bgMusic.play().catch(() => {
      console.log("Esperando interacción del usuario para reproducir música");
    });
  }
}


// ======= APP =======
export default function App() {
  const [screen, setScreen]   = useState("home");
  const [mode, setMode]       = useState(null);
  const [players, setPlayers] = useState([]);
  const [current, setCurrent] = useState(0);
  const [round, setRound]     = useState(1);
  const [question, setQuestion] = useState(null);
  const [timer, setTimer]     = useState(START_TIME);
  const [howOpen, setHowOpen] = useState(false);
  const [feedback, setFeedback] = useState(""); // Estado nuevo para mostrar Correcto/Incorrecto
  const [creditsOpen, setCreditsOpen] = useState(false); // Estado para abrir/cerrar créditos
  
  // Timer por ronda en pantalla de juego
  useEffect(() => {
    let id;
    if (screen === "game") {
      setTimer(START_TIME);
      id = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(id);
  }, [screen, round]);

  // Cuando se acaba el tiempo: -1 vida y pasa turno
  useEffect(() => {
    if (screen === "game" && timer <= 0) {
      setPlayers((ps) => ps.map((p, i) => (i === current ? { ...p, lives: p.lives - 1 } : p)));
      nextTurn();
    }
  }, [timer]);

  function startGame(names) {
    setPlayers(names.map((n) => ({ name: n, lives: START_LIVES, score: 0 })));
    setCurrent(0);
    setRound(1);
    setQuestion(nextQuestion(mode));
    setScreen("game");
  }

  function alive(pl = players) {
    return pl.filter((p) => p.lives > 0);
  }

  function nextTurn() {
    const pl = players;
    if (alive(pl).length <= 1) {
      setScreen("end");
      return;
    }
    const n = pl.length;
    let idx = current;
    for (let i = 0; i < n; i++) {
      idx = (idx + 1) % n;
      if (pl[idx].lives > 0) break;
    }
    setCurrent(idx);
    setRound((r) => r + 1);
    setQuestion(nextQuestion(mode));
  }

  function answer(i) {
    if (!question) return;
    const ok = checkAnswer(question, i);
    if (ok) {
      
      setPlayers((ps) =>
        ps.map((p, ix) => (ix === current ? { ...p, score: p.score + 1 } : p))
      );
      setFeedback("¡Correcto! 🎉");
    } else {
      setPlayers((ps) =>
        ps.map((p, ix) => (ix === current ? { ...p, lives: p.lives - 1 } : p))
      );
      setFeedback("Incorrecto ❌");
    }

    // Mostrar feedback 1.5s y luego pasar turno
    setTimeout(() => {
      setFeedback("");
      nextTurn();
    }, 1500);
  }

  // ----- Pantallas -----
  if (screen === "home") {
    //new Audio("/ok.mp3").play().catch(() => {});
    return (
      <div className="card">
        <h1>BIENVENIDO</h1>
        <div className="menu center">
          <button
    	    className="btn"
    	    onClick={() => {
    	      startMusic();   // 🔊 inicia la música (solo una vez)
    	      setScreen("mode");
  	    }}
	  >
  	    JUGAR
	  </button>
          <button className="btn secondary" onClick={() => setHowOpen(true)}>CÓMO JUGAR</button>
          <button className="btn secondary" onClick={() => setCreditsOpen(true)}>
  	CRÉDITOS
	</button>

	<Modal open={creditsOpen} onClose={() => setCreditsOpen(false)}>
  		<h2>Créditos</h2>
  		<h4>Juego ralizado por el equipo Unión Sigma de matematica discreta de la universidad Jala University.</h4>
 		 <p>Carolina Vallejos Zambrana</p>
 		 <p>Jhaziel Mamani Marca</p>
 		 <p>Lucas Ivan Carrizo Vega</p>
 		 <p>Axel David Coteja Huayhuasi</p>
 		 <p>Paola Fatima Cossio Gutierrez</p>
 		 <p>Nasly Sofia Cuadros Pabón</p>
	</Modal>
        </div>

        <Modal open={howOpen} onClose={() => setHowOpen(false)}>
          <h3>Cómo jugar</h3>
          <ul style={{ margin: "0 0 6px 18px" }}>
            <li>Elige un <b>modo</b> (Conjuntos, Relaciones, Funciones o Inducción).</li>
            <li>Configura de <b>1 a 6 jugadores</b> (local por turnos).</li>
            <li>Cada pregunta tiene <b>tiempo</b>. Fallar o agotar tiempo resta <b>1 vida</b>.</li>
            <li>Gana quien queda con vidas o quien tenga más <b>aciertos</b> al final.</li>
          </ul>
        </Modal>

        <div className="footer">Semana 1–6 — Matemática Discreta</div>
      </div>
    );
  }

  if (screen === "mode") {
    return (
      <div className="card">
        <h2>Elige el modo de juego</h2>
        <div className="menu">
          {MODES.map((m) => (
            <button
              className="btn"
              key={m.key}
              onClick={() => {
                setMode(m.key);
                setScreen("players");
              }}
            >
              {m.label}
            </button>
          ))}
          <button className="btn secondary" onClick={() => setScreen("home")}>
            Volver
          </button>
        </div>
      </div>
    );
  }

  if (screen === "players") {
    return (
      <PlayersSetup
        onStart={startGame}
        onBack={() => setScreen("mode")}
      />
    );
  }

  if (screen === "game") {
    const p = players[current];
    return (
      <div className="card">
        <h2>Turno de: {p?.name}</h2>

        <div className="lives-container">
         {players.map((pl, i) => (
           <div key={i} className="badge">
            {pl.name}: <Hearts n={pl.lives} />
           </div>
         ))}
       </div>

        <p className="center">
          Ronda {round} — Tema:{" "}
          <b>{{ conj: "Conjuntos", rel: "Relaciones", func: "Funciones", indu: "Inducción" }[mode]}</b>{" "}
          — Tiempo: <b>{timer}</b>s
        </p>

        <div className="question">{question?.text}</div>

        {/* NUEVO: Feedback de respuesta */}
        {feedback && (
          <div className={`feedback ${feedback.includes("Correcto") ? "ok" : "fail"}`}>
            {feedback}
          </div>
        )}

        <div className="menu">
          {question?.options.map((op, i) => (
            <button key={i} className="option" onClick={() => answer(i)}>
              {op}
            </button>
          ))}

          <button
            className="btn secondary"
            onClick={() => {
              setPlayers((ps) =>
                ps.map((pl, ix) => (ix === current ? { ...pl, lives: pl.lives - 1 } : pl))
              );
              nextTurn();
            }}
          >
            Saltar (-1 vida)
          </button>
        </div>
      </div>
    );
  }

  if (screen === "end") {
    const alv = players.filter((p) => p.lives > 0);
    const winner = alv[0] || [...players].sort((a, b) => b.score - a.score)[0];
    return (
      <div className="card">
        <h2>Fin de la partida</h2>
        <p className="center">
          Ganador: <b>{winner?.name}</b>
        </p>
        <div className="menu center">
          <button
            className="btn"
            onClick={() => {
              setScreen("players");
              setPlayers([]);
            }}
          >
            Jugar de nuevo
          </button>
          <button
            className="btn secondary"
            onClick={() => {
              setScreen("home");
              setPlayers([]);
            }}
          >
            Inicio
          </button>
        </div>
      </div>
    );
  }

  return null;
}
