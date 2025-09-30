import React, { useEffect, useState } from 'react'
import { nextQuestion, checkAnswer } from './questions'

const MODES = [
  {key:'conj', label:'Conjuntos'},
  {key:'rel', label:'Relaciones'},
  {key:'func', label:'Funciones'},
  {key:'indu', label:'Inducción'},
]


function Hearts({n}){ return <span className="lives">{n>0 ? '❤️'.repeat(n) : '💀'}</span> }



export default function App(){
  const [screen, setScreen] = useState('home')
  const [mode, setMode] = useState(null)
  const [players, setPlayers] = useState([])
  const [current, setCurrent] = useState(0)
  const [round, setRound] = useState(1)
  const [question, setQuestion] = useState(null)
  const [timer, setTimer] = useState(30)

  useEffect(()=>{
    let id
    if(screen==='game'){
      setTimer(30)
      id = setInterval(()=> setTimer(t=>t-1), 1000)
    }
    return ()=> clearInterval(id)
  }, [screen, round])

  useEffect(()=>{
    if(screen==='game' && timer<=0){
      setPlayers(ps => ps.map((p,i)=> i===current ? {...p, lives:p.lives-1} : p))
      nextTurn()
    }
  }, [timer])

  function startGame(names){
    setPlayers(names.map(n=>({name:n, lives:3, score:0})))
    setCurrent(0); setRound(1); setQuestion(nextQuestion(mode))
    setScreen('game')
  }

  function alive(pl=players){ return pl.filter(p=>p.lives>0) }

  function nextTurn(){
    const pl = players
    if(alive(pl).length<=1){ setScreen('end'); return }
    const n = pl.length
    let idx = current
    for(let i=0;i<n;i++){
      idx = (idx+1) % n
      if(pl[idx].lives>0) break
    }
    setCurrent(idx); setRound(r=>r+1); setQuestion(nextQuestion(mode))
  }

  function answer(i){
    const ok = checkAnswer(question, i)
    if(ok){
      setPlayers(ps => ps.map((p,ix)=> ix===current ? {...p, score:p.score+1} : p))
      alert('¡Correcto!')
    }else{
      setPlayers(ps => ps.map((p,ix)=> ix===current ? {...p, lives:p.lives-1} : p))
      alert('Incorrecto ❌')
    }
    nextTurn()
  }

  if(screen==='home'){
    return <div className="card">
      <h1>BIENVENIDO</h1>
      <div className="menu center">
        <button className="btn" onClick={()=>setScreen('mode')}>JUGAR</button>
        <button className="btn secondary" onClick={()=>alert('Elige un tema, define 1–6 jugadores y responde por turnos. Cada error resta una vida.')}>CÓMO JUGAR</button>
        <button className="btn secondary" onClick={()=>alert('Créditos: Equipo…')}>CRÉDITOS</button>
      </div>
      <div className="footer">Semana 1–6 — Matemática Discreta</div>
    </div>
  }

  if(screen==='mode'){
    return <div className="card">
      <h2>Elige el modo de juego</h2>
      <div className="menu">
        {MODES.map(m=> <button className="btn" key={m.key} onClick={()=>{setMode(m.key); setScreen('players')}}>{m.label}</button>)}
        <button className="btn secondary" onClick={()=>setScreen('home')}>Volver</button>
      </div>
    </div>
  }

  if(screen==='players'){
    const [count, setCount] = useState(2)
    const [names, setNames] = useState(Array.from({length:2},(_,i)=>`Jugador ${i+1}`))
    useEffect(()=> setNames(Array.from({length:count},(_,i)=>`Jugador ${i+1}`)), [count])

    return <div className="card">
      <h2>¿Cuántos jugadores?</h2>
      <div className="row">
        {Array.from({length:6},(_,i)=>(
          <span key={i} className="badge" onClick={()=>setCount(i+1)}>{i+1}</span>
        ))}
      </div>
      <div className="menu">
        {names.map((n,i)=>(
          <input key={i} className="input" value={n} onChange={e=>setNames(ns=>ns.map((x,ix)=>ix===i?e.target.value:x))} />
        ))}
      </div>
      <div className="menu">
        <button className="btn" onClick={()=>startGame(names)}>NEXT</button>
        <button className="btn secondary" onClick={()=>setScreen('mode')}>Volver</button>
      </div>
    </div>
  }

  if(screen==='game'){
    const p = players[current]
    return <div className="card">
      <h2>Turno de: {p?.name}</h2>
      <div className="center">Vidas — {players.map((pl,i)=>(
        <span key={i} className="badge">{pl.name}: <Hearts n={pl.lives}/></span>
      ))}</div>
      <p className="center">Ronda {round} — Tema: <b>{{conj:'Conjuntos',rel:'Relaciones',func:'Funciones',indu:'Inducción'}[mode]}</b> — Tiempo: <b>{timer}</b>s</p>
      <div className="question">{question?.text}</div>
      <div className="menu">
        {question?.options.map((op,i)=>(
          <button key={i} className="option" onClick={()=>answer(i)}>{op}</button>
        ))}
        <button className="btn secondary" onClick={()=>{ setPlayers(ps=>ps.map((pl,ix)=>ix===current?{...pl,lives:pl.lives-1}:pl)); nextTurn(); }}>Saltar (-1 vida)</button>
      </div>
    </div>
  }

  if(screen==='end'){
    const alive = players.filter(p=>p.lives>0)
    const winner = alive[0] || [...players].sort((a,b)=>b.score-a.score)[0]
    return <div className="card">
      <h2>Fin de la partida</h2>
      <p className="center">Ganador: <b>{winner?.name}</b></p>
      <div className="menu center">
        <button className="btn" onClick={()=>{ setScreen('players'); setPlayers([]); }}>Jugar de nuevo</button>
        <button className="btn secondary" onClick={()=>{ setScreen('home'); setPlayers([]); }}>Inicio</button>
      </div>
    </div>
  }

  function answer(i){
    const ok = checkAnswer(question, i)
    if(ok){
      new Audio('/ok.mp3').play()   // ✅ sonido acierto
      setPlayers(ps => ps.map((p,ix)=> ix===current ? {...p, score:p.score+1} : p))
      alert('¡Correcto!')
    }else{
      new Audio('/fail.mp3').play() // ❌ sonido error (si agregas fail.mp3)
      setPlayers(ps => ps.map((p,ix)=> ix===current ? {...p, lives:p.lives-1} : p))
      alert('Incorrecto ❌')
    }
    nextTurn()
  }

  function Modal({open, onClose, children}){
    if(!open) return null
    return (
      <div className="modal-backdrop" onClick={onClose}>
        <div className="modal" onClick={e=>e.stopPropagation()}>
          {children}
          <div className="actions">
            <button className="btn secondary" onClick={onClose}>Cerrar</button>
          </div>
        </div>
      </div>
    )
  }

  const [howOpen, setHowOpen] = useState(false);

  


  return null
}
