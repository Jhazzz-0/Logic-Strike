function shuffle(a){ return a.sort(()=>Math.random()-0.5) }
function make(text, correctIndex, options){ return { text, correctIndex, options } }

// CONJUNTOS
const SET_QS = [
  { text:"Sea A={1,2,3,4}, B={3,4,5}. ¿Cuál es A∩B?",
    options:["{3,4}","{1,2}","{5}","{1,2,3,4,5}"], correct:0 },
  { text:"A={1,2,3}, B={a,b}. ¿Cuál es |A×B|?",
    options:["6","5","3","2"], correct:0 },
  { text:"U={1,2,3,4,5}, A={2,4}. ¿Cuál es Aᶜ en U?",
    options:["{1,3,5}","{2,4,5}","{1,2,3}","{4,5}"], correct:0 },
  { text:"Si A⊆B y B⊆C entonces…",
    options:["A⊆C","C⊆A","A=C","A∩B=C"], correct:0 },
];

// RELACIONES
const REL_QS = [
  { text:"En X={1,2,3}, R={(1,1),(2,2),(3,3)}. Propiedades:",
    options:["Reflexiva, simétrica y transitiva","No reflexiva, no simétrica, no transitiva","Solo simétrica","Solo transitiva"], correct:0 },
  { text:"R sobre ℤ: aRb si a−b es par. Propiedades:",
    options:["Reflexiva, simétrica y transitiva","Solo simétrica","Solo reflexiva","Solo transitiva"], correct:0 },
  { text:"R={(1,2),(2,3),(1,3)} sobre {1,2,3}. ¿Es transitiva?",
    options:["Sí","No","Indeterminado","Solo si es reflexiva"], correct:0 },
];

// FUNCIONES
const FUNC_QS = [
  { text:"f: {1,2,3}→{a,b,c,d} con f(1)=a,f(2)=b,f(3)=c. Tipo:",
    options:["Inyectiva (no sobre)","Sobreyectiva (no inyectiva)","Biyectiva","No es función"], correct:0 },
  { text:"Si g∘f es biyectiva y g es inyectiva, entonces f es…",
    options:["Sobreyectiva","Inyectiva","Constante","No se puede concluir"], correct:1 },
  { text:"Dominio de f(x)=√(x−2):",
    options:["[2,∞)","(−∞,2)","ℝ","(2,∞)"], correct:0 },
];

// INDUCCIÓN
const INDU_QS = [
  { text:"Para probar 1+2+…+n = n(n+1)/2 por inducción, el paso clave es:",
    options:["Suponer n=k y demostrar k+1 sumando (k+1)","Probar solo n=1","Elegir k sin hipótesis","Usar contradicción"], correct:0 },
  { text:"Estructura de inducción matemática:",
    options:["Base, hipótesis, paso inductivo","Hipótesis, contradicción, conclusión","Base y conclusión","Solo paso inductivo"], correct:0 },
  { text:"Probar por inducción 2^n ≥ n+1 (n≥1). En el paso se…",
    options:["Asume 2^k ≥ k+1 y prueba 2^{k+1} ≥ (k+1)+1","Prueba 2^1 ≥ 2","Multiplica por 0","Resta 1 a ambos lados"], correct:0 },
];

function asQuestion(q){
  const opts = shuffle(q.options.slice());
  return make(q.text, opts.indexOf(q.options[q.correct]), opts);
}

export function nextQuestion(mode){
  const bank = mode==='conj' ? SET_QS
             : mode==='rel'  ? REL_QS
             : mode==='func' ? FUNC_QS
             :                  INDU_QS;
  return asQuestion(bank[Math.floor(Math.random()*bank.length)]);
}

export function checkAnswer(q, idx){ return idx===q.correctIndex }
