// // questions.js

// Función para mezclar aleatoriamente las opciones
function shuffle(a) {
  return a.sort(() => Math.random() - 0.5);
}

// Crea una estructura de pregunta con texto, índice correcto y opciones
function make(text, correctIndex, options) {
  return { text, correctIndex, options };
}

// ====================== CONJUNTOS ======================
const SET_QS = [
  {
    text: "Sea A={1,2,3,4}, B={3,4,5}. ¿Cuál es A∩B?",
    options: ["{3,4}", "{1,2}", "{5}", "{1,2,3,4,5}"],
    correct: 0
  },
  {
    text: "A={1,2,3}, B={a,b}. ¿Cuál es |A×B|?",
    options: ["6", "5", "3", "2"],
    correct: 0
  },
  {
    text: "U={1,2,3,4,5}, A={2,4}. ¿Cuál es Aᶜ en U?",
    options: ["{1,3,5}", "{2,4,5}", "{1,2,3}", "{4,5}"],
    correct: 0
  },
  {
    text: "Si A⊆B y B⊆C entonces…",
    options: ["A⊆C", "C⊆A", "A=C", "A∩B=C"],
    correct: 0
  },
  {
    text: "¿Cuál es la unión de A={1,2} y B={2,3}?",
    options: ["{1,2,3}", "{2}", "{1,3}", "{1,2}"],
    correct: 0
  },
  {
    text: "Si A={1,2,3} y B={2,3,4}, la diferencia A−B es:",
    options: ["{1}", "{2,3}", "{4}", "{1,4}"],
    correct: 0
  },
  {
    text: "Sea A={1,2,3,4}, B={3,4,5,6}. ¿Cuál es A∩B?",
    options: ["{3,4}", "{1,2}", "{5,6}", "{1,2,5,6}"],
    correct: 0
  },
  {
    text: "A={x | x es par menor que 6}. ¿Cuál es A?",
    options: ["{2,4,6}", "{0,2,4}", "{1,3,5}", "{2,4}"],
    correct: 1
  },
  {
    text: "Si A={a,b,c}, ¿cuántos subconjuntos tiene A?",
    options: ["3", "6", "7", "8"],
    correct: 3
  },
  {
    text: "El conjunto vacío se representa como:",
    options: ["{0}", "{ }", "∅", "B y C son correctas"],
    correct: 3
  },
  {
    text: "Si A={1,2,3} y B={3,4,5}, ¿cuál es A∪B?",
    options: ["{1,2,3,4,5}", "{3}", "{1,2,5}", "{1,2,3,5}"],
    correct: 0
  },
  {
    text: "Si U={1,2,3,4,5,6} y A={2,4,6}, ¿cuál es Aᶜ?",
    options: ["{1,3,5}", "{2,4,6}", "{1,2,3}", "{3,4,5}"],
    correct: 0
  }
];

// ====================== RELACIONES ======================
const REL_QS = [
  {
    text: "En X={1,2,3}, R={(1,1),(2,2),(3,3)}. Propiedades:",
    options: [
      "Reflexiva, simétrica y transitiva",
      "No reflexiva, no simétrica, no transitiva",
      "Solo simétrica",
      "Solo transitiva"
    ],
    correct: 0
  },
  {
    text: "R sobre ℤ: aRb si a−b es par. Propiedades:",
    options: [
      "Reflexiva, simétrica y transitiva",
      "Solo simétrica",
      "Solo reflexiva",
      "Solo transitiva"
    ],
    correct: 0
  },
  {
    text: "R={(1,2),(2,3),(1,3)} sobre {1,2,3}. ¿Es transitiva?",
    options: ["Sí", "No", "Indeterminado", "Solo si es reflexiva"],
    correct: 0
  },
  {
    text: "Si una relación es reflexiva y simétrica pero no transitiva, es:",
    options: [
      "Una relación de equivalencia incompleta",
      "Una función",
      "Una relación vacía",
      "Una relación antisimétrica"
    ],
    correct: 0
  },
  {
    text: "¿Cuál de las siguientes NO es una propiedad de relación?",
    options: ["Idempotente", "Reflexiva", "Simétrica", "Transitiva"],
    correct: 0
  },
  {
    text: "Si R = {(1,1), (2,2), (3,3), (1,2)} sobre A={1,2,3}. ¿R es simétrica?",
    options: ["Sí", "No", "Solo si agregamos (2,1)", "Depende de A"],
    correct: 1
  },
  {
    text: "Si R = {(1,2), (2,3), (1,3)}. ¿R es reflexiva?",
    options: ["Sí", "No", "Solo si agregamos (a,a)", "Depende del conjunto"],
    correct: 1
  },
  {
    text: "Cuando R = {(1,2), (2,1), (1,3), (3,1)}. ¿Qué propiedad cumple?",
    options: ["Simétrica", "Reflexiva", "Transitiva", "Antisimétrica"],
    correct: 0
  },
  {
    text: "Si R = {(1,2), (2,3), (3,1)}. ¿Es transitiva?",
    options: ["Sí", "No", "Solo si agregamos (1,1)", "Es simétrica"],
    correct: 1
  }
];

// ====================== FUNCIONES ======================
const FUNC_QS = [
  {
    text: "f: {1,2,3}→{a,b,c,d} con f(1)=a,f(2)=b,f(3)=c. Tipo:",
    options: [
      "Inyectiva (no sobre)",
      "Sobreyectiva (no inyectiva)",
      "Biyectiva",
      "No es función"
    ],
    correct: 0
  },
  {
    text: "Si g∘f es biyectiva y g es inyectiva, entonces f es…",
    options: ["Sobreyectiva", "Inyectiva", "Constante", "No se puede concluir"],
    correct: 1
  },
  {
    text: "Dominio de f(x)=√(x−2):",
    options: ["[2,∞)", "(−∞,2)", "ℝ", "(2,∞)"],
    correct: 0
  },
  {
    text: "¿Qué tipo de función es f(x)=x² sobre los reales?",
    options: ["No inyectiva ni sobreyectiva", "Biyectiva", "Constante", "Lineal"],
    correct: 0
  },
  {
    text: "Si f(x)=2x y g(x)=x+3, entonces (g∘f)(x) es:",
    options: ["2x+3", "x+6", "2x+6", "x+5"],
    correct: 0
  },
  {
    text: "Si cada elemento del dominio se asocia con un único elemento del codominio, la función es:",
    options: ["Inyectiva", "Sobreyectiva", "Biyectiva", "Constante"],
    correct: 0
  },
  {
    text: "Si todo elemento del codominio tiene al menos una imagen en el dominio, la función es:",
    options: ["Sobreyectiva", "Inyectiva", "Biyectiva", "No es función"],
    correct: 0
  },
  {
    text: "Una función es biyectiva si es:",
    options: [
      "Inyectiva y Sobreyectiva",
      "Solo Inyectiva",
      "Solo Sobreyectiva",
      "Constante y Simétrica"
    ],
    correct: 0
  },
{
    text: "Si dos elementos distintos del dominio se asocian a la misma imagen, la función no es:",
    options: ["Inyectiva", "Sobreyectiva", "Biyectiva", "Total"],
    correct: 0
  }
];

// ====================== INDUCCIÓN ======================
const INDU_QS = [
  {
    text: "Para probar 1+2+…+n = n(n+1)/2 por inducción, el paso clave es:",
    options: [
      "Suponer n=k y demostrar k+1 sumando (k+1)",
      "Probar solo n=1",
      "Elegir k sin hipótesis",
      "Usar contradicción"
    ],
    correct: 0
  },
  {
    text: "Estructura de inducción matemática:",
    options: [
      "Base, hipótesis, paso inductivo",
      "Hipótesis, contradicción, conclusión",
      "Base y conclusión",
      "Solo paso inductivo"
    ],
    correct: 0
  },
  {
    text: "Probar por inducción 2^n ≥ n+1 (n≥1). En el paso se…",
    options: [
      "Asume 2^k ≥ k+1 y prueba 2^{k+1} ≥ (k+1)+1",
      "Prueba 2^1 ≥ 2",
      "Multiplica por 0",
      "Resta 1 a ambos lados"
    ],
    correct: 0
  },
  {
    text: "Pruebe por inducción matemática que 3+7+11+…+(4n−1)=n(2n+1). ¿Cuál es el caso base?",
    options: ["n=1", "n=2", "n=3", "n=0"],
    correct: 0
  },
  {
    text: "Demostrar que 1·2 + 2·3 + … + n(n+1) = n(n+1)(n+2)/3. ¿Qué representa la hipótesis de inducción?",
    options: [
      "La suposición de que se cumple para n=k",
      "La verificación numérica para n=1",
      "La conclusión final",
      "El paso inductivo"
    ],
    correct: 0
  },
  {
    text: "Demostrar que si n es un número entero positivo, entonces 4ⁿ + 15ⁿ − 1 es múltiplo de 9. ¿Qué indica el caso base?",
    options: [
      "Que para n=1 la expresión vale 18",
      "Que para n=2 el resultado es 9",
      "Que no se cumple para ningún n",
      "Que la expresión no depende de n"
    ],
    correct: 0
  },
  {
    text: "Demostrar que 1+3+5+...+(2n−1)=n². ¿Cuál es el resultado del paso inductivo?",
    options: ["(k+1)²", "k²+1", "2k+1", "n²+2"],
    correct: 0
  },
  {
    text: "En la inducción de 1+2+3+...+n = n(n+1)/2, ¿cuál es el resultado correcto para n=5?",
    options: ["15", "10", "12", "20"],
    correct: 0
  },
  {
    text: "Si el caso base no se cumple, la demostración por inducción:",
    options: [
      "No puede iniciarse",
      "Sigue siendo válida",
      "Se hace más sencilla",
      "Depende del paso inductivo"
    ],
    correct: 0
  }
];

// ====================== FUNCIONES BASE ======================
function asQuestion(q) {
  const opts = shuffle(q.options.slice());
  return make(q.text, opts.indexOf(q.options[q.correct]), opts);
}

export function nextQuestion(mode) {
  const bank =
    mode === "conj"
      ? SET_QS
      : mode === "rel"
      ? REL_QS
      : mode === "func"
      ? FUNC_QS
      : INDU_QS;
  return asQuestion(bank[Math.floor(Math.random() * bank.length)]);
}

export function checkAnswer(q, idx) {
  return idx === q.correctIndex;
}
