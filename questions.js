/**
 * Banco de preguntas para el Examen Virtual de Optación a Beca Académica
 * Facultad de Ingeniería — Universidad Privada del Valle (UNIVALLE)
 * Nivel y formato basados en los exámenes de ingreso FCyT - UMSS (SAGAA).
 *
 * Distribución solicitada:
 * - Álgebra: 5 preguntas
 * - Química: 4 preguntas
 * - Trigonometría: 4 preguntas
 * - Física: 5 preguntas
 * - Series: 3 preguntas
 * - Razonamiento Lógico: 4 preguntas
 * Total: 25 preguntas (4 puntos c/u = 100 puntos)
 */

window.EXAM_CONFIG = {
  institution: "Universidad Privada del Valle (UNIVALLE)",
  country: "Bolivia",
  faculty: "Facultad de Ingeniería (Todas las Carreras de Ingeniería)",
  examTitle: "Examen Virtual de Optación a Beca Académica",
  referenceSource: "Nivel y estructura basados en exámenes de ingreso FCyT - UMSS",
  defaultApplicantName: "Santiago Machado Lague",
  durationSeconds: 2 * 60 * 60, // 2 horas exactas (7200 segundos)
  maxSecurityStrikes: 3,
  passingScore: 60,
  scholarshipBands: [
    { min: 90, label: "Beca Excelencia Académica (Postulación Prioritaria)", badge: "excelencia" },
    { min: 75, label: "Apto para Beca Académica de Ingeniería", badge: "apto" },
    { min: 60, label: "Preseleccionado — Evaluación Complementaria", badge: "preseleccionado" },
    { min: 0,  label: "Puntaje insuficiente para Beca en esta convocatoria", badge: "no-apto" }
  ],
  careers: [
    "Ingeniería Civil",
    "Ingeniería Industrial",
    "Ingeniería en Sistemas Informáticos",
    "Ingeniería Electromecánica",
    "Ingeniería Electrónica",
    "Ingeniería Biomédica",
    "Ingeniería Aeronáutica",
    "Ingeniería Mecatrónica",
    "Ingeniería Petrolera, Gas y Energías",
    "Ingeniería en Industrias Alimentarias"
  ],
  categories: [
    { id: "algebra", name: "Álgebra", count: 5, color: "#8B1230" },
    { id: "quimica", name: "Química", count: 4, color: "#0F766E" },
    { id: "trigonometria", name: "Trigonometría", count: 4, color: "#005477" },
    { id: "fisica", name: "Física", count: 5, color: "#1D4ED8" },
    { id: "series", name: "Series", count: 3, color: "#7C3AED" },
    { id: "razonamiento", name: "Razonamiento Lógico", count: 4, color: "#B45309" }
  ]
};

window.EXAM_QUESTIONS = [
  // ==================== ÁLGEBRA (5) ====================
  {
    id: 1,
    categoryId: "algebra",
    category: "Álgebra",
    topic: "Ecuaciones Exponenciales",
    questionHtml: "Hallar el valor de <em>x</em> que satisface la siguiente ecuación exponencial:<div class='math-block'>2<sup>x+3</sup> + 2<sup>x+1</sup> − 2<sup>x</sup> = 36</div>",
    questionPlain: "Hallar el valor de x que satisface la ecuacion exponencial: 2^(x+3) + 2^(x+1) - 2^x = 36",
    options: [
      { key: "A", html: "1", plain: "1" },
      { key: "B", html: "2", plain: "2" },
      { key: "C", html: "3", plain: "3" },
      { key: "D", html: "4", plain: "4" },
      { key: "E", html: "0", plain: "0" }
    ],
    correct: "B",
    solutionSteps: [
      "Aplicamos la propiedad de potencias a^(m+n) = a^m · a^n en cada término:",
      "2^x · 2^3 + 2^x · 2^1 - 2^x = 36",
      "Factorizamos el factor común 2^x:",
      "2^x · (8 + 2 - 1) = 36",
      "2^x · 9 = 36  =>  2^x = 36 / 9 = 4",
      "Como 4 = 2^2, igualamos los exponentes: x = 2."
    ]
  },
  {
    id: 2,
    categoryId: "algebra",
    category: "Álgebra",
    topic: "Ecuaciones Logarítmicas",
    questionHtml: "Resolver la siguiente ecuación logarítmica para <em>x</em> &gt; 2:<div class='math-block'>log<sub>2</sub>(x − 2) + log<sub>2</sub>(x + 2) = 5</div>",
    questionPlain: "Resolver la ecuacion logaritmica para x > 2: log_2(x - 2) + log_2(x + 2) = 5",
    options: [
      { key: "A", html: "4", plain: "4" },
      { key: "B", html: "5", plain: "5" },
      { key: "C", html: "8", plain: "8" },
      { key: "D", html: "6", plain: "6" },
      { key: "E", html: "3", plain: "3" }
    ],
    correct: "D",
    solutionSteps: [
      "Usamos la propiedad de suma de logaritmos de igual base: log_b(M) + log_b(N) = log_b(M · N):",
      "log_2[(x - 2)(x + 2)] = 5",
      "Aplicamos diferencia de cuadrados: (x - 2)(x + 2) = x^2 - 4:",
      "log_2(x^2 - 4) = 5",
      "Pasamos a forma exponencial: x^2 - 4 = 2^5 = 32  =>  x^2 = 36  =>  x = ±6.",
      "Por la condición de dominio x > 2, descartamos x = -6. Por tanto, x = 6.",
      "Verificación: log_2(4) + log_2(8) = 2 + 3 = 5."
    ]
  },
  {
    id: 3,
    categoryId: "algebra",
    category: "Álgebra",
    topic: "Productos Notables",
    questionHtml: "Si se cumple que <em>a</em> + <em>b</em> = 7 y <em>ab</em> = 10, calcular el valor numérico de la expresión:<div class='math-block'>E = a<sup>3</sup> + b<sup>3</sup></div>",
    questionPlain: "Si a + b = 7 y ab = 10, calcular el valor numerico de E = a^3 + b^3.",
    options: [
      { key: "A", html: "133", plain: "133" },
      { key: "B", html: "125", plain: "125" },
      { key: "C", html: "143", plain: "143" },
      { key: "D", html: "153", plain: "153" },
      { key: "E", html: "210", plain: "210" }
    ],
    correct: "A",
    solutionSteps: [
      "Recordamos la identidad de Cauchy para el cubo de un binomio:",
      "(a + b)^3 = a^3 + b^3 + 3ab(a + b)",
      "Despejamos E = a^3 + b^3:",
      "a^3 + b^3 = (a + b)^3 - 3ab(a + b)",
      "Sustituimos los datos a + b = 7 y ab = 10:",
      "E = 7^3 - 3(10)(7) = 343 - 210 = 133."
    ]
  },
  {
    id: 4,
    categoryId: "algebra",
    category: "Álgebra",
    topic: "Ecuaciones Cuadráticas (Propiedades de Raíces)",
    questionHtml: "Si <em>x</em><sub>1</sub> y <em>x</em><sub>2</sub> son las raíces de la ecuación cuadrática 2<em>x</em><sup>2</sup> − 10<em>x</em> + 6 = 0, determine el valor de:<div class='math-block'>M = <span class='frac'><span>1</span><span>x<sub>1</sub></span></span> + <span class='frac'><span>1</span><span>x<sub>2</sub></span></span></div>",
    questionPlain: "Si x1 y x2 son las raices de 2x^2 - 10x + 6 = 0, determine el valor de M = 1/x1 + 1/x2.",
    options: [
      { key: "A", html: "3/5", plain: "3/5" },
      { key: "B", html: "5/6", plain: "5/6" },
      { key: "C", html: "−5/3", plain: "-5/3" },
      { key: "D", html: "2", plain: "2" },
      { key: "E", html: "5/3", plain: "5/3" }
    ],
    correct: "E",
    solutionSteps: [
      "Para una ecuación cuadrática ax^2 + bx + c = 0 (con a = 2, b = -10, c = 6), aplicamos las relaciones de Vieta:",
      "Suma de raíces: x1 + x2 = -b / a = -(-10) / 2 = 5",
      "Producto de raíces: x1 · x2 = c / a = 6 / 2 = 3",
      "Sumamos las fracciones algebraicas en M:",
      "M = 1/x1 + 1/x2 = (x1 + x2) / (x1 · x2) = 5 / 3."
    ]
  },
  {
    id: 5,
    categoryId: "algebra",
    category: "Álgebra",
    topic: "División de Polinomios (Teorema del Resto)",
    questionHtml: "Determine el valor de la constante <em>k</em> para que el polinomio <em>P</em>(<em>x</em>) = 2<em>x</em><sup>3</sup> − 5<em>x</em><sup>2</sup> + <em>kx</em> − 6 sea divisible exactamente por (<em>x</em> − 2).",
    questionPlain: "Determine el valor de k para que el polinomio P(x) = 2x^3 - 5x^2 + kx - 6 sea divisible exactamente por (x - 2).",
    options: [
      { key: "A", html: "3", plain: "3" },
      { key: "B", html: "4", plain: "4" },
      { key: "C", html: "5", plain: "5" },
      { key: "D", html: "6", plain: "6" },
      { key: "E", html: "−5", plain: "-5" }
    ],
    correct: "C",
    solutionSteps: [
      "Por el Teorema del Resto, si P(x) es divisible exactamente por (x - 2), el residuo al evaluar en x = 2 debe ser cero: P(2) = 0.",
      "Evaluamos P(2):",
      "2(2)^3 - 5(2)^2 + k(2) - 6 = 0",
      "2(8) - 5(4) + 2k - 6 = 0",
      "16 - 20 + 2k - 6 = 0  =>  2k - 10 = 0",
      "Despejamos k: 2k = 10  =>  k = 5."
    ]
  },

  // ==================== QUÍMICA (4) ====================
  {
    id: 6,
    categoryId: "quimica",
    category: "Química",
    topic: "Estequiometría (Masa–Masa)",
    questionHtml: "Dada la reacción balanceada de descomposición térmica del carbonato de calcio:<div class='math-block'>CaCO<sub>3</sub> &rarr; CaO + CO<sub>2</sub></div>¿Cuántos gramos de óxido de calcio (CaO) se obtienen a partir de 250 g de CaCO<sub>3</sub> puro? <em>(Masas atómicas: Ca = 40, C = 12, O = 16 g/mol)</em>.",
    questionPlain: "Dada la reaccion balanceada CaCO3 -> CaO + CO2, cuantos gramos de CaO se obtienen a partir de 250 g de CaCO3 puro? (Ca=40, C=12, O=16 g/mol).",
    options: [
      { key: "A", html: "112 g", plain: "112 g" },
      { key: "B", html: "125 g", plain: "125 g" },
      { key: "C", html: "140 g", plain: "140 g" },
      { key: "D", html: "168 g", plain: "168 g" },
      { key: "E", html: "224 g", plain: "224 g" }
    ],
    correct: "C",
    solutionSteps: [
      "Calculamos las masas molares de CaCO3 y CaO:",
      "M(CaCO3) = 40 + 12 + 3(16) = 100 g/mol",
      "M(CaO) = 40 + 16 = 56 g/mol",
      "Convertimos la masa de CaCO3 a moles:",
      "n(CaCO3) = 250 g / 100 g/mol = 2,5 mol",
      "Según la estequiometría 1:1 de la reacción balanceada, se forman 2,5 mol de CaO.",
      "Calculamos la masa de CaO: m = 2,5 mol × 56 g/mol = 140 g."
    ]
  },
  {
    id: 7,
    categoryId: "quimica",
    category: "Química",
    topic: "Estado Gaseoso (Gases Ideales)",
    questionHtml: "Un recipiente rígido contiene 4 moles de un gas ideal a una temperatura de 27 °C y ocupa un volumen de 16,4 litros. Calcular la presión del gas en atmósferas. <em>(Considere R = 0,082 atm·L / mol·K)</em>.",
    questionPlain: "Un recipiente rigido contiene 4 moles de un gas ideal a 27 C y ocupa un volumen de 16,4 L. Calcular la presion en atmosferas (R = 0,082 atm*L/(mol*K)).",
    options: [
      { key: "A", html: "3 atm", plain: "3 atm" },
      { key: "B", html: "4,5 atm", plain: "4,5 atm" },
      { key: "C", html: "5 atm", plain: "5 atm" },
      { key: "D", html: "6 atm", plain: "6 atm" },
      { key: "E", html: "8 atm", plain: "8 atm" }
    ],
    correct: "D",
    solutionSteps: [
      "Convertimos la temperatura a escala absoluta (Kelvin):",
      "T = 27 + 273 = 300 K",
      "Aplicamos la ecuación de estado de los gases ideales: P · V = n · R · T",
      "Despejamos la presión P = (n · R · T) / V:",
      "P = (4 mol × 0,082 atm·L/(mol·K) × 300 K) / 16,4 L",
      "P = (4 × 24,6) / 16,4 = 98,4 / 16,4 = 6 atm."
    ]
  },
  {
    id: 8,
    categoryId: "quimica",
    category: "Química",
    topic: "Soluciones y Molaridad",
    questionHtml: "Se disuelven 19,6 g de ácido sulfúrico (H<sub>2</sub>SO<sub>4</sub>) en suficiente agua hasta completar un volumen final de 500 mL de solución. ¿Cuál es la molaridad (M) de la solución? <em>(Masas atómicas: H = 1, S = 32, O = 16 g/mol)</em>.",
    questionPlain: "Se disuelven 19,6 g de H2SO4 en agua hasta completar 500 mL de solucion. Cual es la molaridad (M)? (H=1, S=32, O=16 g/mol).",
    options: [
      { key: "A", html: "0,2 M", plain: "0,2 M" },
      { key: "B", html: "0,4 M", plain: "0,4 M" },
      { key: "C", html: "0,5 M", plain: "0,5 M" },
      { key: "D", html: "0,8 M", plain: "0,8 M" },
      { key: "E", html: "1,0 M", plain: "1,0 M" }
    ],
    correct: "B",
    solutionSteps: [
      "Calculamos la masa molar del ácido sulfúrico (H2SO4):",
      "M(H2SO4) = 2(1) + 32 + 4(16) = 98 g/mol",
      "Calculamos los moles de soluto:",
      "n = 19,6 g / 98 g/mol = 0,2 mol",
      "Convertimos el volumen de la solución a litros: V = 500 mL = 0,5 L",
      "Calculamos la molaridad: M = n / V = 0,2 mol / 0,5 L = 0,4 M."
    ]
  },
  {
    id: 9,
    categoryId: "quimica",
    category: "Química",
    topic: "Números de Oxidación y Reacciones Redox",
    questionHtml: "Determine el estado de oxidación del cromo (Cr) en el ion dicromato <strong>Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup></strong> y la cantidad de electrones que gana cada átomo de Cr al reducirse a <strong>Cr<sup>3+</sup></strong>.",
    questionPlain: "Determine el estado de oxidacion del cromo (Cr) en el ion dicromato Cr2O7(2-) y cuantos electrones gana cada atomo de Cr al reducirse a Cr(3+).",
    options: [
      { key: "A", html: "+6 y gana 3 e<sup>−</sup>", plain: "+6 y gana 3 e-" },
      { key: "B", html: "+6 y gana 6 e<sup>−</sup>", plain: "+6 y gana 6 e-" },
      { key: "C", html: "+7 y gana 4 e<sup>−</sup>", plain: "+7 y gana 4 e-" },
      { key: "D", html: "+3 y pierde 3 e<sup>−</sup>", plain: "+3 y pierde 3 e-" },
      { key: "E", html: "+5 y gana 2 e<sup>−</sup>", plain: "+5 y gana 2 e-" }
    ],
    correct: "A",
    solutionSteps: [
      "Sea x el estado de oxidación del Cr. El oxígeno actúa con -2 y la carga total del ion es -2:",
      "2x + 7(-2) = -2",
      "2x - 14 = -2  =>  2x = +12  =>  x = +6.",
      "Al reducirse de Cr(+6) a Cr(+3), el estado de oxidación disminuye en 3 unidades.",
      "Por tanto, cada átomo de cromo tiene estado de oxidación +6 y gana 3 electrones."
    ]
  },

  // ==================== TRIGONOMETRÍA (4) ====================
  {
    id: 10,
    categoryId: "trigonometria",
    category: "Trigonometría",
    topic: "Razones Trigonométricas en Cuadrantes",
    questionHtml: "Sabiendo que sen(&alpha;) = 3/5 y que el ángulo &alpha; pertenece al segundo cuadrante (90° &lt; &alpha; &lt; 180°), calcular el valor exacto de:<div class='math-block'>E = tan(&alpha;) + sec(&alpha;)</div>",
    questionPlain: "Sabiendo que sen(alfa) = 3/5 y que alfa esta en el segundo cuadrante (90° < alfa < 180°), calcular E = tan(alfa) + sec(alfa).",
    options: [
      { key: "A", html: "−2", plain: "-2" },
      { key: "B", html: "−1/2", plain: "-1/2" },
      { key: "C", html: "1/2", plain: "1/2" },
      { key: "D", html: "2", plain: "2" },
      { key: "E", html: "−7/4", plain: "-7/4" }
    ],
    correct: "A",
    solutionSteps: [
      "Usamos la identidad pitagórica sen²(alfa) + cos²(alfa) = 1:",
      "cos²(alfa) = 1 - (3/5)² = 1 - 9/25 = 16/25",
      "Como alfa pertenece al segundo cuadrante, el coseno es negativo: cos(alfa) = -4/5.",
      "Calculamos tan(alfa) y sec(alfa):",
      "tan(alfa) = sen(alfa) / cos(alfa) = (3/5) / (-4/5) = -3/4",
      "sec(alfa) = 1 / cos(alfa) = -5/4",
      "Sumamos ambos valores: E = -3/4 + (-5/4) = -8/4 = -2."
    ]
  },
  {
    id: 11,
    categoryId: "trigonometria",
    category: "Trigonometría",
    topic: "Identidades de Ángulo Doble",
    questionHtml: "Simplificar la siguiente expresión trigonométrica (para los ángulos donde esté definida):<div class='math-block'>K = <span class='frac'><span>sen(2x)</span><span>1 + cos(2x)</span></span></div>",
    questionPlain: "Simplificar la expresion trigonometrica K = sen(2x) / (1 + cos(2x)).",
    options: [
      { key: "A", html: "cot(x)", plain: "cot(x)" },
      { key: "B", html: "sec(x)", plain: "sec(x)" },
      { key: "C", html: "tan(x)", plain: "tan(x)" },
      { key: "D", html: "sen(x)", plain: "sen(x)" },
      { key: "E", html: "2 tan(x)", plain: "2 tan(x)" }
    ],
    correct: "C",
    solutionSteps: [
      "Aplicamos las identidades del ángulo doble:",
      "sen(2x) = 2 sen(x) cos(x)",
      "cos(2x) = 2 cos²(x) - 1  =>  1 + cos(2x) = 2 cos²(x)",
      "Sustituimos en la expresión K:",
      "K = [2 sen(x) cos(x)] / [2 cos²(x)]",
      "Simplificamos el factor común 2 cos(x):",
      "K = sen(x) / cos(x) = tan(x)."
    ]
  },
  {
    id: 12,
    categoryId: "trigonometria",
    category: "Trigonometría",
    topic: "Ecuaciones Trigonométricas",
    questionHtml: "Hallar la suma de todas las soluciones de la ecuación trigonométrica en el intervalo [0°, 360°):<div class='math-block'>2 cos<sup>2</sup>(&theta;) − cos(&theta;) − 1 = 0</div>",
    questionPlain: "Hallar la suma de todas las soluciones de 2 cos^2(theta) - cos(theta) - 1 = 0 en el intervalo [0°, 360°).",
    options: [
      { key: "A", html: "180°", plain: "180°" },
      { key: "B", html: "240°", plain: "240°" },
      { key: "C", html: "300°", plain: "300°" },
      { key: "D", html: "480°", plain: "480°" },
      { key: "E", html: "360°", plain: "360°" }
    ],
    correct: "E",
    solutionSteps: [
      "Factorizamos la ecuación cuadrática en términos de cos(theta):",
      "(2 cos(theta) + 1)(cos(theta) - 1) = 0",
      "Caso 1: cos(theta) = 1  =>  en [0°, 360°), la solución es theta = 0°.",
      "Caso 2: cos(theta) = -1/2  =>  el coseno es negativo en II y III cuadrante:",
      "theta = 180° - 60° = 120°  y  theta = 180° + 60° = 240°.",
      "Sumamos todas las soluciones válidas: 0° + 120° + 240° = 360°."
    ]
  },
  {
    id: 13,
    categoryId: "trigonometria",
    category: "Trigonometría",
    topic: "Resolución de Triángulos (Ley de Cosenos)",
    questionHtml: "Dos lados de un terreno triangular miden <em>a</em> = 8 m y <em>b</em> = 5 m, y forman entre sí un ángulo de 60°. ¿Cuál es la longitud del tercer lado <em>c</em>?",
    questionPlain: "Dos lados de un terreno triangular miden a = 8 m y b = 5 m, formando un angulo de 60°. Cual es la longitud del tercer lado c?",
    options: [
      { key: "A", html: "6 m", plain: "6 m" },
      { key: "B", html: "7 m", plain: "7 m" },
      { key: "C", html: "&radic;59 m", plain: "raiz(59) m" },
      { key: "D", html: "9 m", plain: "9 m" },
      { key: "E", html: "&radic;89 m", plain: "raiz(89) m" }
    ],
    correct: "B",
    solutionSteps: [
      "Aplicamos la Ley de Cosenos: c² = a² + b² - 2ab · cos(60°)",
      "Sustituimos a = 8, b = 5 y cos(60°) = 1/2:",
      "c² = 8² + 5² - 2(8)(5)(1/2)",
      "c² = 64 + 25 - 40 = 49",
      "Tomamos la raíz cuadrada positiva: c = raiz(49) = 7 m."
    ]
  },

  // ==================== FÍSICA (5) ====================
  {
    id: 14,
    categoryId: "fisica",
    category: "Física",
    topic: "Análisis Vectorial",
    questionHtml: "Dos vectores coplanares de magnitudes <em>A</em> = 6 u y <em>B</em> = 10 u forman entre sí un ángulo de 60°. ¿Cuál es el módulo del vector resultante <strong>R</strong> = <strong>A</strong> + <strong>B</strong>?",
    questionPlain: "Dos vectores de magnitudes A = 6 u y B = 10 u forman entre si un angulo de 60°. Cual es el modulo del vector resultante R = A + B?",
    options: [
      { key: "A", html: "12 u", plain: "12 u" },
      { key: "B", html: "13 u", plain: "13 u" },
      { key: "C", html: "14 u", plain: "14 u" },
      { key: "D", html: "16 u", plain: "16 u" },
      { key: "E", html: "&radic;136 u", plain: "raiz(136) u" }
    ],
    correct: "C",
    solutionSteps: [
      "Por el método del paralelogramo para la suma de vectores:",
      "R = raiz(A² + B² + 2·A·B·cos(60°))",
      "Sustituimos A = 6, B = 10 y cos(60°) = 0,5:",
      "R = raiz(6² + 10² + 2(6)(10)(0,5))",
      "R = raiz(36 + 100 + 60) = raiz(196) = 14 u."
    ]
  },
  {
    id: 15,
    categoryId: "fisica",
    category: "Física",
    topic: "Cinemática (MRUV)",
    questionHtml: "Un móvil parte del reposo con aceleración constante y recorre una distancia de 180 m en los primeros 6 s. ¿Cuál es la rapidez que alcanza al final de los 6 s?",
    questionPlain: "Un movil parte del reposo con aceleracion constante y recorre 180 m en los primeros 6 s. Cual es la rapidez al final de los 6 s?",
    options: [
      { key: "A", html: "30 m/s", plain: "30 m/s" },
      { key: "B", html: "45 m/s", plain: "45 m/s" },
      { key: "C", html: "50 m/s", plain: "50 m/s" },
      { key: "D", html: "60 m/s", plain: "60 m/s" },
      { key: "E", html: "72 m/s", plain: "72 m/s" }
    ],
    correct: "D",
    solutionSteps: [
      "Datos: v0 = 0 m/s, d = 180 m, t = 6 s.",
      "De la ecuación de desplazamiento en MRUV: d = v0·t + (1/2)·a·t²",
      "180 = 0 + (1/2)·a·(6)²  =>  180 = 18a  =>  a = 10 m/s².",
      "Calculamos la velocidad final: vf = v0 + a·t = 0 + 10(6) = 60 m/s.",
      "(Método alterno: d = [(v0 + vf)/2]·t  =>  180 = (vf/2)·6  =>  vf = 60 m/s)."
    ]
  },
  {
    id: 16,
    categoryId: "fisica",
    category: "Física",
    topic: "Movimiento Parabólico",
    questionHtml: "Un proyectil es lanzado desde el suelo con una rapidez inicial de 40 m/s formando un ángulo de 30° por encima de la horizontal. Despreciando la resistencia del aire y usando <em>g</em> = 10 m/s<sup>2</sup>, ¿cuál es la altura máxima alcanzada?",
    questionPlain: "Un proyectil se lanza desde el suelo con v0 = 40 m/s a 30° sobre la horizontal (g = 10 m/s^2). Cual es la altura maxima alcanzada?",
    options: [
      { key: "A", html: "10 m", plain: "10 m" },
      { key: "B", html: "15 m", plain: "15 m" },
      { key: "C", html: "20 m", plain: "20 m" },
      { key: "D", html: "40 m", plain: "40 m" },
      { key: "E", html: "80 m", plain: "80 m" }
    ],
    correct: "C",
    solutionSteps: [
      "Hallamos la componente vertical de la velocidad inicial:",
      "v0y = v0 · sen(30°) = 40 × 0,5 = 20 m/s",
      "En el punto más alto, vy = 0. Usamos la fórmula de altura máxima:",
      "H_max = (v0y)² / (2g) = (20)² / (2 × 10) = 400 / 20 = 20 m."
    ]
  },
  {
    id: 17,
    categoryId: "fisica",
    category: "Física",
    topic: "Dinámica (Leyes de Newton y Rozamiento)",
    questionHtml: "Un bloque de masa <em>m</em> = 5 kg se desliza sobre una superficie horizontal rugosa con coeficiente de rozamiento cinético &mu;<sub>k</sub> = 0,2. Si se le aplica una fuerza horizontal constante de 30 N, determine la aceleración del bloque. <em>(Use g = 10 m/s<sup>2</sup>)</em>.",
    questionPlain: "Un bloque de masa m = 5 kg se desliza sobre una superficie horizontal con mu_k = 0,2 bajo una fuerza horizontal de 30 N (g = 10 m/s^2). Determine su aceleracion.",
    options: [
      { key: "A", html: "2 m/s<sup>2</sup>", plain: "2 m/s^2" },
      { key: "B", html: "4 m/s<sup>2</sup>", plain: "4 m/s^2" },
      { key: "C", html: "5 m/s<sup>2</sup>", plain: "5 m/s^2" },
      { key: "D", html: "6 m/s<sup>2</sup>", plain: "6 m/s^2" },
      { key: "E", html: "8 m/s<sup>2</sup>", plain: "8 m/s^2" }
    ],
    correct: "B",
    solutionSteps: [
      "En el eje vertical hay equilibrio: Normal N = m·g = 5 kg × 10 m/s² = 50 N.",
      "Calculamos la fuerza de rozamiento cinético:",
      "fk = mu_k · N = 0,2 × 50 N = 10 N.",
      "Aplicamos la Segunda Ley de Newton en el eje horizontal: F - fk = m · a",
      "30 - 10 = 5 · a  =>  20 = 5a  =>  a = 4 m/s²."
    ]
  },
  {
    id: 18,
    categoryId: "fisica",
    category: "Física",
    topic: "Conservación de la Energía Mecánica",
    questionHtml: "Un bloque de 2 kg se suelta desde el reposo en la parte superior de una rampa curva completamente lisa (sin fricción) de 5 m de altura. ¿Con qué rapidez llega a la base de la rampa? <em>(Use g = 10 m/s<sup>2</sup>)</em>.",
    questionPlain: "Un bloque de 2 kg se suelta desde el reposo en lo alto de una rampa lisa de 5 m de altura (g = 10 m/s^2). Con que rapidez llega a la base?",
    options: [
      { key: "A", html: "10 m/s", plain: "10 m/s" },
      { key: "B", html: "5 m/s", plain: "5 m/s" },
      { key: "C", html: "8 m/s", plain: "8 m/s" },
      { key: "D", html: "14,1 m/s", plain: "14,1 m/s" },
      { key: "E", html: "20 m/s", plain: "20 m/s" }
    ],
    correct: "A",
    solutionSteps: [
      "Como no existe fricción, se conserva la energía mecánica total (Em_inicial = Em_final):",
      "m · g · h = (1/2) · m · v²",
      "Simplificamos la masa m en ambos miembros y despejamos v:",
      "v = raiz(2 · g · h) = raiz(2 × 10 × 5) = raiz(100) = 10 m/s."
    ]
  },

  // ==================== SERIES (3) ====================
  {
    id: 19,
    categoryId: "series",
    category: "Series",
    topic: "Sucesiones Numéricas de Segundo Orden",
    questionHtml: "Determine el término que continúa en la siguiente sucesión numérica:<div class='math-block'>3, &nbsp; 7, &nbsp; 15, &nbsp; 27, &nbsp; 43, &nbsp; ?</div>",
    questionPlain: "Determine el siguiente termino de la sucesion numerica: 3, 7, 15, 27, 43, ?",
    options: [
      { key: "A", html: "59", plain: "59" },
      { key: "B", html: "61", plain: "61" },
      { key: "C", html: "63", plain: "63" },
      { key: "D", html: "65", plain: "65" },
      { key: "E", html: "67", plain: "67" }
    ],
    correct: "C",
    solutionSteps: [
      "Calculamos las diferencias consecutivas entre términos adyacentes:",
      "7 - 3 = 4",
      "15 - 7 = 8",
      "27 - 15 = 12",
      "43 - 27 = 16",
      "Se observa una progresión en las diferencias que aumenta de 4 en 4 (+4, +8, +12, +16).",
      "La siguiente diferencia es 16 + 4 = 20. Por tanto, el término buscado es 43 + 20 = 63."
    ]
  },
  {
    id: 20,
    categoryId: "series",
    category: "Series",
    topic: "Series y Progresiones Aritméticas",
    questionHtml: "En una progresión aritmética, el primer término es <em>a</em><sub>1</sub> = 5 y la diferencia común es <em>d</em> = 3. ¿Cuál es la suma de los primeros 12 términos de la serie?",
    questionPlain: "En una progresion aritmetica con a1 = 5 y diferencia comun d = 3, cual es la suma de los primeros 12 terminos?",
    options: [
      { key: "A", html: "228", plain: "228" },
      { key: "B", html: "240", plain: "240" },
      { key: "C", html: "252", plain: "252" },
      { key: "D", html: "258", plain: "258" },
      { key: "E", html: "276", plain: "276" }
    ],
    correct: "D",
    solutionSteps: [
      "Primero calculamos el duodécimo término a_12 usando a_n = a_1 + (n - 1)·d:",
      "a_12 = 5 + (12 - 1) × 3 = 5 + 33 = 38.",
      "Aplicamos la fórmula de la suma de los n primeros términos: S_n = [(a_1 + a_n) · n] / 2",
      "S_12 = [(5 + 38) × 12] / 2 = 43 × 6 = 258."
    ]
  },
  {
    id: 21,
    categoryId: "series",
    category: "Series",
    topic: "Serie Geométrica Infinita",
    questionHtml: "Calcular el valor exacto de la suma de la siguiente serie geométrica infinita:<div class='math-block'>S = 12 + 6 + 3 + <span class='frac'><span>3</span><span>2</span></span> + <span class='frac'><span>3</span><span>4</span></span> + &hellip;</div>",
    questionPlain: "Calcular el valor exacto de la suma de la serie geometrica infinita: S = 12 + 6 + 3 + 3/2 + 3/4 + ...",
    options: [
      { key: "A", html: "18", plain: "18" },
      { key: "B", html: "21", plain: "21" },
      { key: "C", html: "30", plain: "30" },
      { key: "D", html: "36", plain: "36" },
      { key: "E", html: "24", plain: "24" }
    ],
    correct: "E",
    solutionSteps: [
      "Identificamos el primer término a_1 = 12 y la razón geométrica r = 6 / 12 = 1/2.",
      "Como |r| = 1/2 < 1, la serie converge y su suma infinita es S = a_1 / (1 - r):",
      "S = 12 / (1 - 1/2) = 12 / (1/2) = 12 × 2 = 24."
    ]
  },

  // ==================== RAZONAMIENTO LÓGICO (4) ====================
  {
    id: 22,
    categoryId: "razonamiento",
    category: "Razonamiento Lógico",
    topic: "Lógica Proposicional (Equivalencias)",
    questionHtml: "Si la afirmación: <em>«Si un estudiante aprueba Cálculo I, entonces puede inscribir Física II»</em> es verdadera, ¿cuál de las siguientes proposiciones es <strong>necesariamente verdadera</strong>?",
    questionPlain: "Si la afirmacion 'Si un estudiante aprueba Calculo I, entonces puede inscribir Fisica II' es verdadera, cual proposicion es necesariamente verdadera?",
    options: [
      { key: "A", html: "Si un estudiante puede inscribir Física II, entonces aprobó Cálculo I.", plain: "Si un estudiante puede inscribir Fisica II, entonces aprobo Calculo I." },
      { key: "B", html: "Si un estudiante no aprueba Cálculo I, entonces no puede inscribir Física II.", plain: "Si un estudiante no aprueba Calculo I, entonces no puede inscribir Fisica II." },
      { key: "C", html: "Si un estudiante no puede inscribir Física II, entonces no aprobó Cálculo I.", plain: "Si un estudiante no puede inscribir Fisica II, entonces no aprobo Calculo I." },
      { key: "D", html: "Todos los estudiantes que inscriben Física II reprueban Cálculo I.", plain: "Todos los estudiantes que inscriben Fisica II reprueban Calculo I." },
      { key: "E", html: "Ningún estudiante que aprueba Cálculo I puede inscribir Física II.", plain: "Ningun estudiante que aprueba Calculo I puede inscribir Fisica II." }
    ],
    correct: "C",
    solutionSteps: [
      "Formalizamos las proposiciones: p = 'Aprueba Cálculo I', q = 'Puede inscribir Física II'.",
      "La premisa dada es la implicación condicional: p -> q.",
      "En lógica proposicional, una implicación p -> q es lógicamente equivalente únicamente a su contrarrecíproca (contrapositiva): no-q -> no-p.",
      "Traducida al lenguaje natural: 'Si un estudiante no puede inscribir Física II, entonces no aprobó Cálculo I' (opción C).",
      "Las opciones A (recíproca) y B (inversa) no son equivalentes lógicas de p -> q."
    ]
  },
  {
    id: 23,
    categoryId: "razonamiento",
    category: "Razonamiento Lógico",
    topic: "Ordenamiento Deductivo",
    questionHtml: "Cuatro postulantes a una beca de Ingeniería (Ana, Bruno, Carla y Diego) ocuparon los puestos 1.º, 2.º, 3.º y 4.º sin empates. Se sabe que:<br>1) Ana obtuvo mayor puntaje que Bruno, pero no logró el primer lugar.<br>2) Diego obtuvo menor puntaje que Bruno.<br>3) Carla superó a Diego.<br>¿Quién obtuvo el <strong>primer lugar</strong> y quién obtuvo el <strong>último lugar</strong>, respectivamente?",
    questionPlain: "Cuatro postulantes (Ana, Bruno, Carla y Diego) ocuparon los puestos 1o al 4o sin empates: 1) Ana supero a Bruno, pero no logro el 1er lugar. 2) Diego obtuvo menor puntaje que Bruno. 3) Carla supero a Diego. Quien obtuvo el 1er lugar y quien el ultimo?",
    options: [
      { key: "A", html: "Ana y Diego", plain: "Ana y Diego" },
      { key: "B", html: "Carla y Diego", plain: "Carla y Diego" },
      { key: "C", html: "Carla y Bruno", plain: "Carla y Bruno" },
      { key: "D", html: "Bruno y Ana", plain: "Bruno y Ana" },
      { key: "E", html: "Ana y Carla", plain: "Ana y Carla" }
    ],
    correct: "B",
    solutionSteps: [
      "De las premisas (1) y (2) obtenemos la cadena parcial: Ana > Bruno > Diego.",
      "Como Ana NO obtuvo el primer lugar (premisa 1), alguien debe superarla.",
      "El único postulante restante es Carla; por lo tanto, Carla necesariamente ocupa el 1er lugar.",
      "El orden definitivo de mayor a menor puntaje es: 1.º Carla, 2.º Ana, 3.º Bruno, 4.º Diego.",
      "Se verifica también la premisa (3): Carla > Diego. Respuesta: Carla y Diego."
    ]
  },
  {
    id: 24,
    categoryId: "razonamiento",
    category: "Razonamiento Lógico",
    topic: "Teoría de Conjuntos (Razonamiento Cuantitativo)",
    questionHtml: "De un grupo de 60 postulantes a becas de Ingeniería, 35 prefieren el área de Programación, 28 prefieren Robótica y 10 no prefieren ninguna de estas dos áreas. ¿Cuántos postulantes prefieren <strong>ambas áreas</strong> simultáneamente?",
    questionPlain: "De 60 postulantes a becas de Ingenieria, 35 prefieren Programacion, 28 prefieren Robotica y 10 no prefieren ninguna. Cuantos prefieren ambas areas?",
    options: [
      { key: "A", html: "8", plain: "8" },
      { key: "B", html: "10", plain: "10" },
      { key: "C", html: "15", plain: "15" },
      { key: "D", html: "13", plain: "13" },
      { key: "E", html: "18", plain: "18" }
    ],
    correct: "D",
    solutionSteps: [
      "Calculamos cuántos postulantes prefieren al menos una de las dos áreas:",
      "|P U R| = Total - Ninguna = 60 - 10 = 50.",
      "Aplicamos el principio de inclusión-exclusión: |P U R| = |P| + |R| - |P ∩ R|",
      "50 = 35 + 28 - x  =>  50 = 63 - x  =>  x = 13.",
      "Comprobación: Solo Programación (22) + Solo Robótica (15) + Ambas (13) + Ninguna (10) = 60."
    ]
  },
  {
    id: 25,
    categoryId: "razonamiento",
    category: "Razonamiento Lógico",
    topic: "Razonamiento Proporcional (Tasas de Trabajo)",
    questionHtml: "Dos impresoras 3D de un laboratorio de Ingeniería trabajan simultáneamente para fabricar un prototipo. La impresora A sola tarda 6 horas en completar el trabajo y la impresora B sola tarda 3 horas. ¿Cuánto tiempo tardarán en fabricar el prototipo trabajando juntas al mismo ritmo?",
    questionPlain: "La impresora 3D A sola tarda 6 horas en fabricar un prototipo y la impresora B sola tarda 3 horas. Cuanto tardaran trabajando juntas?",
    options: [
      { key: "A", html: "1,5 horas", plain: "1,5 horas" },
      { key: "B", html: "2 horas", plain: "2 horas" },
      { key: "C", html: "2,5 horas", plain: "2,5 horas" },
      { key: "D", html: "4 horas", plain: "4 horas" },
      { key: "E", html: "4,5 horas", plain: "4,5 horas" }
    ],
    correct: "B",
    solutionSteps: [
      "Expresamos la fracción del prototipo que cada impresora realiza en 1 hora:",
      "Tasa de A = 1/6 del trabajo por hora.",
      "Tasa de B = 1/3 del trabajo por hora.",
      "Sumamos ambas tasas de trabajo conjunto:",
      "Tasa combinada = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 del trabajo por hora.",
      "El tiempo total requerido es el inverso de la tasa combinada: t = 1 / (1/2) = 2 horas."
    ]
  }
];
