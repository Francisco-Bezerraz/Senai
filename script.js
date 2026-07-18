/**
 * ==========================================================================
 * CORE LOGIC - SENAI VESTIBULAR ARCHITECTURE (v2.1 CONTENT MATRICES)
 * ==========================================================================
 */

import { parseInstitutionName, normalizeGeminiResponse } from "./src/utils.js";

const BACKEND_API_URL = "/api/questoes";

// Seletores do DOM
const viewLogin = document.getElementById("login");
const viewHome = document.getElementById("home");
const viewDados = document.getElementById("dados");
const viewQuiz = document.getElementById("quiz");
const appSidebar = document.getElementById("appSidebar");

const btnEntrar = document.getElementById("btnEntrar");
const btnVoltarHome = document.getElementById("btnVoltarHome");
const formFaculdade = document.getElementById("formFaculdade");
const inputFaculdade = document.getElementById("inputFaculdade");
const quizQuestionsContainer = document.getElementById("quizQuestions");
const quizTitle = document.getElementById("quizTitle");
const quizSubtitle = document.getElementById("quizSubtitle");
const formQuiz = document.getElementById("quizForm");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const quizResultPanel = document.getElementById("quizResultPanel");
const resultSummaryContainer = document.getElementById("resultSummary");
const resultDetailList = document.getElementById("resultDetails");
const resultActions = document.getElementById("resultActions");
const historyContainer = document.getElementById("resultHistory");

let currentQuizQuestions = [];
let currentQuizTitle = "";
let quizHistory = [];

/**
 * Helper para extração limpa de nomes de instituições de URLs complexas
 */
async function fetchDeepSeekQuestions(targetUrl) {
  const institution = parseInstitutionName(targetUrl);

  try {
    const response = await fetch(BACKEND_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ institutionUrl: targetUrl })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Backend DeepSeek falhou: ${response.status} ${response.statusText} - ${errorText}`);
    }

    const responseData = await response.json();
    const questions = normalizeGeminiResponse(responseData);

    console.log(`[QUESTÕES] Questões carregadas via backend DeepSeek para: ${institution}`);
    return questions;
  } catch (error) {
    console.error(`[QUESTÕES] Erro ao carregar da DeepSeek para ${institution}:`, error);
    console.warn(`[QUESTÕES] Usando base local para ${institution}.`);
    return generateLocalVestibularQuestions(targetUrl);
  }
}

function generateLocalVestibularQuestions(urlInput) {
  const targetInstitution = parseInstitutionName(urlInput);
  const targetLower = targetInstitution.toLowerCase();

  if (targetLower.includes("usp") || targetLower.includes("fuvest")) {
    return [
      {
        subject: "Português - Literatura Brasileira",
        statement: `[FUVEST/USP] Em "Memórias Póstumas de Brás Cubas", Machado de Assis usa a voz do narrador defunto para criar um efeito de distanciamento crítico. Isso serve principalmente para:`,
        options: [
          "Permitir ao autor expor críticas sociais com ironia e sutileza.",
          "Aumentar o sentimentalismo romântico e naturalista da narrativa.",
          "Justificar um registro histórico fictício com precisão documental.",
          "Eliminar a presença de elementos fantásticos da obra."
        ],
        correctIdx: 0
      },
      {
        subject: "Matemática - Geometria Analítica",
        statement: `[FUVEST/USP] Os pontos A(1, 2) e B(3, 4) são vértices consecutivos de um quadrado ABCD. A equação da reta que passa por A e B é:`,
        options: [
          "x - y + 1 = 0",
          "2x + y - 4 = 0",
          "x + y - 3 = 0",
          "3x - 2y + 1 = 0"
        ],
        correctIdx: 0
      },
      {
        subject: "História - Brasil Colônia",
        statement: `[FUVEST/USP] O sistema plantation no Nordeste colonial foi marcado por:`,
        options: [
          "Trabalho escravo e monocultura de exportação.",
          "Pequenas propriedades de policultura familiar.",
          "Industrialização imediata do Nordeste.",
          "Abolição do trabalho escravo no século XVII."
        ],
        correctIdx: 0
      },
      {
        subject: "Matemática - Funções",
        statement: `[FUVEST/USP] Se f(x)=2x²-8x+6, o valor mínimo de f ocorre em x=`,
        options: [
          "2",
          "-2",
          "4",
          "1"
        ],
        correctIdx: 0
      },
      {
        subject: "Português - Gramática",
        statement: `[FUVEST/USP] Em "Os Inhamuns são um povo do sertão nordestino", o termo "sertão" funciona como:`,
        options: [
          "Adjunto adverbial de lugar.",
          "Predicativo do sujeito.",
          "Objeto direto.",
          "Complemento nominal."
        ],
        correctIdx: 0
      },
      {
        subject: "Biologia - Evolução",
        statement: `[FUVEST/USP] A seleção natural age sobre a variabilidade das populações independentemente de:`,
        options: [
          "Preferência de caracteres existentes.",
          "Aparecimento de novas mutações.",
          "Sobrevivência diferencial dos indivíduos.",
          "A transmissão genética dos caracteres."
        ],
        correctIdx: 0
      },
      {
        subject: "Fisica - Óptica",
        statement: `[FUVEST/USP] Um espelho côncavo forma imagem real de um objeto colocado além do foco. O sinal da distância da imagem é:`,
        options: [
          "Positivo.",
          "Negativo.",
          "Nulo.",
          "Indeterminado."
        ],
        correctIdx: 0
      },
      {
        subject: "Química - Estequiometria",
        statement: `[FUVEST/USP] A massa molar do NaCl é 58,5 g/mol. Para preparar 117 g de solução 1 molar, a massa de NaCl necessária é:`,
        options: [
          "58,5 g.",
          "117 g.",
          "29,25 g.",
          "1170 g."
        ],
        correctIdx: 0
      },
      {
        subject: "Geografia - Urbanismo",
        statement: `[FUVEST/USP] A metropolização brasileira se caracteriza por:`,
        options: [
          "Concentração de serviços e emprego nas grandes cidades.",
          "Descentralização total do desenvolvimento.",
          "Uniformidade socioeconômica entre todas as cidades.",
          "Prevalência de atividades agrícolas no centro urbano."
        ],
        correctIdx: 0
      },
      {
        subject: "Português - Interpretação de Texto",
        statement: `[FUVEST/USP] Um enunciado argumentativo que utiliza dados e exemplos busca principalmente:`,
        options: [
          "Aumentar a credibilidade e sustentar a tese.",
          "Desviar a atenção para elementos emocionais.",
          "Criar contradições lógicas intencionais.",
          "Eliminar evidências concretas."
        ],
        correctIdx: 0
      }
    ];
  }

  if (targetLower.includes("unicamp")) {
    return [
      {
        subject: "Português - Leitura Crítica",
        statement: `[UNICAMP] Textos argumentativos de divulgação científica geralmente combinam dados e certezas com voz pessoal do narrador. Essa estratégia busca principalmente:`,
        options: [
          "Engajar o leitor por meio de evidências e credibilidade.",
          "Substituir o argumento lógico por frases de efeito emocionais.",
          "Reduzir o rigor técnico para tornar o texto fictício.",
          "Isolar o conteúdo científico do contexto social."
        ],
        correctIdx: 0
      },
      {
        subject: "Matemática - Funções Exponenciais",
        statement: `[UNICAMP] Se f(x) = a · log(x + b), com a e b positivos, e o gráfico de f intercepta o eixo x em (2,0) e passa por (6,2), então a + b vale:`,
        options: [
          "3",
          "1",
          "5",
          "2"
        ],
        correctIdx: 0
      },
      {
        subject: "Biologia - Genética",
        statement: `[UNICAMP] Em uma população em equilíbrio de Hardy-Weinberg, a frequência de um alelo recessivo q é 0,2. A frequência dos indivíduos homozigotos recessivos é:`,
        options: [
          "0,04",
          "0,16",
          "0,20",
          "0,40"
        ],
        correctIdx: 0
      },
      {
        subject: "Química - Equilíbrio",
        statement: `[UNICAMP] Aumentando a temperatura de uma reação endotérmica em equilíbrio, a constante de equilíbrio:`,
        options: [
          "Aumenta.",
          "Diminui.",
          "Permanece constante.",
          "Zera."
        ],
        correctIdx: 0
      },
      {
        subject: "História - Ditadura",
        statement: `[UNICAMP] A abertura política no Brasil foi influenciada principalmente por:`,
        options: [
          "Pressão popular, crise econômica e reformas militares.",
          "Fortalecimento do AI-5.",
          "Isolamento do país no contexto internacional.",
          "Expansão do regime autoritário."
        ],
        correctIdx: 0
      },
      {
        subject: "Física - Energia",
        statement: `[UNICAMP] Um corpo de 2 kg possui energia cinética de 18 J. Sua velocidade é:`,
        options: [
          "3 m/s.",
          "6 m/s.",
          "9 m/s.",
          "12 m/s."
        ],
        correctIdx: 0
      },
      {
        subject: "Português - Semântica",
        statement: `[UNICAMP] A antonímia parcial entre palavras indica que:`,
        options: [
          "O significado oposto depende do contexto.",
          "Elas são completamente inversas em todos os contextos.",
          "Têm o mesmo sentido em uso formal.",
          "Não compartilham nenhum campo semântico."
        ],
        correctIdx: 0
      },
      {
        subject: "Matemática - Geometria Analítica",
        statement: `[UNICAMP] A equação da circunferência que passa por (0,0), (2,0) e (0,2) é:`,
        options: [
          "x² + y² - 2x - 2y = 0",
          "x² + y² + 2x + 2y = 0",
          "x² + y² - 2x + 2y = 0",
          "x² + y² + 2x - 2y = 0"
        ],
        correctIdx: 0
      },
      {
        subject: "Geografia - Clima",
        statement: `[UNICAMP] A região de clima equatorial caracteriza-se por:`,
        options: [
          "Temperaturas altas e chuva abundante durante o ano todo.",
          "Estações secas longas e frio intenso.",
          "Verão frio e inverno quente.",
          "Pouca umidade e grande amplitude térmica."
        ],
        correctIdx: 0
      },
      {
        subject: "Sociologia - Cultura",
        statement: `[UNICAMP] A diversidade cultural na sociedade contemporânea se manifesta principalmente por:`,
        options: [
          "Formas de expressão, crenças e hábitos variados.",
          "Uniformização absoluta do comportamento.",
          "Desaparecimento de identidades locais.",
          "Monocultura em todas as classes sociais."
        ],
        correctIdx: 0
      }
    ];
  }

  if (targetLower.includes("enem")) {
    return [
      {
        subject: "Matemática - Estatística",
        statement: `[ENEM] Um estudante registrou 120, 150, 130, 160 e 140 kWh. A média e a mediana são, respectivamente:`,
        options: [
          "140 kWh e 140 kWh.",
          "140 kWh e 130 kWh.",
          "150 kWh e 140 kWh.",
          "130 kWh e 150 kWh."
        ],
        correctIdx: 0
      },
      {
        subject: "Biologia - Ecologia",
        statement: `[ENEM] A eutrofização de um corpo d'água por excesso de nutrientes causa mortandade de peixes principalmente devido à:`,
        options: [
          "Redução do oxigênio dissolvido na água.",
          "Aumento imediato da luminosidade aquática.",
          "Contaminação por metais pesados sem impacto biológico.",
          "Diminuição da atividade bacteriana aeróbica."
        ],
        correctIdx: 0
      },
      {
        subject: "Química - Soluções",
        statement: `[ENEM] A massa de soluto necessária para preparar 500 mL de solução 1 molar de NaCl é:`,
        options: [
          "29,25 g.",
          "58,5 g.",
          "11,7 g.",
          "117 g."
        ],
        correctIdx: 0
      },
      {
        subject: "Português - Interpretação",
        statement: `[ENEM] Em um texto dissertativo, o conectivo "portanto" indica:`,
        options: [
          "Conclusão ou consequência.",
          "Contraste entre ideias.",
          "Tempo futuro.",
          "Causa direta."
        ],
        correctIdx: 0
      },
      {
        subject: "História - Brasil República",
        statement: `[ENEM] A Constituição de 1988 consolidou o regime democrático no país ao:`,
        options: [
          "Garantir direitos fundamentais e pluralismo político.",
          "Restaurar o regime militar.",
          "Eliminar a separação de poderes.",
          "Proibir partidos políticos."
        ],
        correctIdx: 0
      },
      {
        subject: "Matemática - Probabilidade",
        statement: `[ENEM] Ao lançar um dado honesto, a probabilidade de sair um número par é:`,
        options: [
          "1/2.",
          "1/3.",
          "1/6.",
          "2/3."
        ],
        correctIdx: 0
      },
      {
        subject: "Física - Mecânica",
        statement: `[ENEM] Um corpo em movimento retilíneo uniforme tem aceleração:`,
        options: [
          "Zero.",
          "Constante e positiva.",
          "Variável.",
          "Negativa sempre."
        ],
        correctIdx: 0
      },
      {
        subject: "Geografia - Globalização",
        statement: `[ENEM] A globalização favorece a circulação de bens e informações por:`,
        options: [
          "Redes de comunicação e transporte integradas.",
          "Isolamento cultural completo.",
          "Restrição total de fluxos econômicos.",
          "Transporte apenas local."
        ],
        correctIdx: 0
      },
      {
        subject: "Sociologia - Diversidade",
        statement: `[ENEM] Políticas de ação afirmativa buscam reduzir desigualdades por meio de:`,
        options: [
          "Ações temporárias de inclusão social.",
          "Exclusão de minorias.",
          "Uniformização cultural.",
          "Eliminação da igualdade de oportunidades."
        ],
        correctIdx: 0
      },
      {
        subject: "Linguagens - Função da Linguagem",
        statement: `[ENEM] O uso do recurso "você" em um texto jornalístico indica:`,
        options: [
          "Função apelativa.",
          "Função referencial.",
          "Função poética.",
          "Função metalinguística."
        ],
        correctIdx: 0
      }
    ];
  }

  return [
    {
      subject: "Matemática - Funções Quadráticas",
      statement: `[Vestibular / ${targetInstitution}] A função L(x) = -x² + 8x - 12 modela o lucro (em milhares de reais) de uma empresa. O valor máximo de L ocorre em:`,
      options: [
        "4 licenças vendidas.",
        "2 licenças vendidas.",
        "6 licenças vendidas.",
        "3 licenças vendidas."
      ],
      correctIdx: 0
    },
    {
      subject: "Português - Crase",
      statement: `[Vestibular / ${targetInstitution}] Assinale a frase em que o uso de crase está correto:`,
      options: [
        "O coordenador do SENAI fez referência à teoria estudada, visando à aprovação de todos os estudantes.",
        "Após o término do simulado, os candidatos começaram à caminhar em direção à saída principal.",
        "O diretor da unidade entregou a premiação à ele logo após parabenizar publicamente à equipe técnica.",
        "Sempre íamos à praça de alimentação central dispostos à comprar livros didáticos usados."
      ],
      correctIdx: 0
    },
    {
      subject: "Química - Estequiometria",
      statement: `[Vestibular / ${targetInstitution}] A combustão de 1 mol de CH₄ consome 2 mols de O₂ e forma 1 mol de CO₂. A massa de CO₂ produzida é:`,
      options: [
        "44 gramas.",
        "16 gramas.",
        "32 gramas.",
        "22 gramas."
      ],
      correctIdx: 0
    },
    {
      subject: "Biologia - Citologia",
      statement: `[Vestibular / ${targetInstitution}] As mitocôndrias são responsáveis principalmente por:`,
      options: [
        "Produzir energia para a célula.",
        "Armazenar material genético.",
        "Sintetizar proteínas.",
        "Controlar a osmose."
      ],
      correctIdx: 0
    },
    {
      subject: "História - Brasil Império",
      statement: `[Vestibular / ${targetInstitution}] A economia do café no século XIX no Brasil contribuiu para:`,
      options: [
        "A expansão da malha ferroviária no Sudeste.",
        "A industrialização imediata do Nordeste.",
        "A queda imediata do regime monárquico.",
        "O fim da escravidão em 1831."
      ],
      correctIdx: 0
    },
    {
      subject: "Matemática - Probabilidade",
      statement: `[Vestibular / ${targetInstitution}] Um dado honesto é lançado. A chance de sair número par é:`,
      options: [
        "1/2.",
        "1/3.",
        "1/6.",
        "2/3."
      ],
      correctIdx: 0
    },
    {
      subject: "Português - Concordância",
      statement: `[Vestibular / ${targetInstitution}] "Nós iremos" está correto porque o verbo concorda com:`,
      options: [
        "O sujeito composto.",
        "O objeto direto.",
        "O predicativo.",
        "A regência nominal."
      ],
      correctIdx: 0
    },
    {
      subject: "Geografia - Urbanização",
      statement: `[Vestibular / ${targetInstitution}] O crescimento das metrópoles é acompanhado por:`,
      options: [
        "Aumento da oferta de serviços e transporte.",
        "Redução contínua de população urbana.",
        "Isolamento total das áreas periféricas.",
        "Desaparecimento das dinâmicas regionais."
      ],
      correctIdx: 0
    },
    {
      subject: "Física - Energia Potencial",
      statement: `[Vestibular / ${targetInstitution}] Um objeto de 3 kg levantado 2 m em um campo gravitacional de 10 N/kg possui energia potencial de:`,
      options: [
        "60 J.",
        "6 J.",
        "30 J.",
        "600 J."
      ],
      correctIdx: 0
    },
    {
      subject: "Química - Ligações",
      statement: `[Vestibular / ${targetInstitution}] A diferença de eletronegatividade maior entre átomos geralmente resulta em:`,
      options: [
        "Ligação iônica.",
        "Ligação metálica.",
        "Ligações de hidrogênio.",
        "Forças de dispersão."
      ],
      correctIdx: 0
    }
  ];
}

async function getQuizQuestions(urlInput) {
  return await fetchDeepSeekQuestions(urlInput);
}

/**
 * Banco de Dados de Matérias Reais por Vestibular (Português, Matemática, etc.)
 */
function generateVestibularDataset(urlInput) {
  return generateLocalVestibularQuestions(urlInput);
}

/**
 * Gerenciador de Transições de Telas Fluidas
 */
function switchActiveView(targetView) {
  [viewLogin, viewHome, viewDados, viewQuiz].forEach(view => {
    view.hidden = true;
    view.classList.remove("is-visible");
  });

  if (targetView === viewLogin) {
    appSidebar.hidden = true;
  } else {
    appSidebar.hidden = false;
  }

  targetView.hidden = false;
  
  setTimeout(() => {
    targetView.classList.add("is-visible");
    executeGsapMicrointeractions(targetView);
  }, 50);
}

/**
 * Animações Avançadas com GSAP (Efeito Stagger fluido inspirado na Serotoninn)
 */
function executeGsapMicrointeractions(viewContainer) {
  if (typeof gsap === "undefined") return;

  if (viewContainer === viewHome) {
    gsap.fromTo(".bento-card", 
      { opacity: 0, y: 35, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1, ease: "power4.out" }
    );
    gsap.from(".dashboard-header", { opacity: 0, x: -20, duration: 0.6, ease: "power2.out" });
  }

  if (viewContainer === viewLogin) {
    gsap.from(".split-hero__content > *", { opacity: 0, y: 30, duration: 0.8, stagger: 0.15, ease: "power3.out" });
    gsap.from(".split-form__card", { opacity: 0, x: 20, duration: 0.8, delay: 0.2, ease: "power3.out" });
  }

  if (viewContainer === viewQuiz) {
    gsap.from(".quiz-panel-left > *", { opacity: 0, x: -30, duration: 0.7, stagger: 0.1, ease: "power3.out" });
    gsap.from(".question-block", { opacity: 0, y: 40, duration: 0.8, delay: 0.1, ease: "power4.out" });
  }
}

/**
 * Renderizador Dinâmico do Fluxo Imersivo de Questões
 */
function buildQuizInterface(quizData) {
  currentQuizQuestions = quizData.questions;
  currentQuizTitle = quizData.title;
  quizResultPanel?.classList.add("hidden");
  resultSummaryContainer?.classList.remove("is-visible");
  if (formQuiz) formQuiz.classList.remove("interactive-quiz-form--hidden");

  quizTitle.textContent = `Simulado ${quizData.title}`;
  quizSubtitle.textContent = `A IA mapeou as matérias mais recorrentes encontradas no edital desta instituição.`;

  quizQuestionsContainer.innerHTML = quizData.questions.map((q, qIdx) => {
    const optionsHtml = q.options.map((opt, oIdx) => `
      <label class="option-label" data-question="${qIdx}" data-answer="${oIdx}">
        <input type="radio" name="question-${qIdx}" value="${oIdx}" />
        <span>${opt}</span>
      </label>
    `).join("");

    return `
      <article class="question-block" tabindex="-1" data-question-index="${qIdx}">
        <div class="question-header">
          <span class="question-number">Questão ${qIdx + 1}</span>
          <span class="question-subject-tag">${q.subject}</span>
        </div>
        <div class="question-statement">
          <p>${q.statement}</p>
        </div>
        <div class="options-stack">${optionsHtml}</div>
        <div class="question-error-message" aria-live="polite"></div>
      </article>
    `;
  }).join("");

  setupInteractiveOptions();
  updateProgressTracker(0, quizData.questions.length);
}

/**
 * Feedback de seleção elegante nas opções de resposta
 */
function setupInteractiveOptions() {
  const allOptions = document.querySelectorAll(".option-label");
  allOptions.forEach(label => {
    const radio = label.querySelector('input[type="radio"]');
    
    label.addEventListener("click", () => {
      const qIdx = label.getAttribute("data-question");
      const currentBlock = label.closest(".question-block");

      document.querySelectorAll(`.option-label[data-question="${qIdx}"]`).forEach(el => {
        el.classList.remove("is-selected");
      });
      
      label.classList.add("is-selected");
      radio.checked = true;

      if (currentBlock) {
        currentBlock.classList.remove("question-block--error");
        currentBlock.removeAttribute("aria-invalid");
        const errorMessage = currentBlock.querySelector(".question-error-message");
        if (errorMessage) errorMessage.textContent = "";
      }

      calculateLiveProgress();
      renderUnansweredSummary();
    });
  });
}

/**
 * Medidor de progresso em tempo real
 */
function calculateLiveProgress() {
  const totalQuestions = document.querySelectorAll(".question-block").length;
  const answeredQuestions = new Set();
  
  document.querySelectorAll('.option-label input[type="radio"]:checked').forEach(input => {
    answeredQuestions.add(input.name);
  });

  updateProgressTracker(answeredQuestions.size, totalQuestions);
}

function clearQuestionErrorStates() {
  document.querySelectorAll(".question-block--error").forEach(block => {
    block.classList.remove("question-block--error");
    block.removeAttribute("aria-invalid");
    const errorMessage = block.querySelector(".question-error-message");
    if (errorMessage) errorMessage.textContent = "";
  });
}

function clearQuestionPendingStates() {
  document.querySelectorAll(".question-block--pending").forEach(block => {
    block.classList.remove("question-block--pending");
  });
}

function getUnansweredQuestionBlocks() {
  return Array.from(document.querySelectorAll(".question-block")).filter(block => {
    return !block.querySelector('input[type="radio"]:checked');
  });
}

function focusAndScrollToBlock(block) {
  if (!block) return;
  block.scrollIntoView({ behavior: "smooth", block: "center" });
  block.focus({ preventScroll: true });
}

function renderUnansweredSummary() {
  const unanswered = getUnansweredQuestionBlocks();
  const panel = document.getElementById("unansweredSummaryPanel");
  if (!panel) return;

  if (!unanswered.length) {
    panel.classList.add("hidden");
    clearQuestionPendingStates();
    return;
  }

  panel.classList.remove("hidden");
  panel.innerHTML = `
    <div class="unanswered-summary-header">
      <strong>${unanswered.length} questão${unanswered.length === 1 ? "" : "s"} pendente${unanswered.length === 1 ? "" : "s"}</strong>
      <p>Toque para ir direto à questão.</p>
    </div>
    <div class="unanswered-list">
      ${unanswered.map(block => {
        const index = Number(block.dataset.questionIndex) + 1;
        return `<button type="button" class="unanswered-item" data-question-index="${index - 1}">Questão ${index}</button>`;
      }).join("")}
    </div>
  `;

  unanswered.forEach(block => block.classList.add("question-block--pending"));

  panel.querySelectorAll(".unanswered-item").forEach(button => {
    button.addEventListener("click", () => {
      const idx = Number(button.dataset.questionIndex);
      const targetBlock = document.querySelector(`.question-block[data-question-index="${idx}"]`);
      if (targetBlock) {
        focusAndScrollToBlock(targetBlock);
      }
    });
  });
}

function showQuestionError(block) {
  if (!block) return;
  clearQuestionErrorStates();
  clearQuestionPendingStates();

  const unanswered = getUnansweredQuestionBlocks();
  unanswered.forEach(pendingBlock => pendingBlock.classList.add("question-block--pending"));

  block.classList.add("question-block--error");
  block.setAttribute("aria-invalid", "true");
  const errorMessage = block.querySelector(".question-error-message");
  if (errorMessage) {
    errorMessage.innerHTML = `<span class="error-badge" aria-hidden="true">⚠</span> Esta questão precisa ser respondida.`;
  }

  renderUnansweredSummary();
  setTimeout(() => focusAndScrollToBlock(block), 50);
}

function updateProgressTracker(current, total) {
  const percentage = total > 0 ? (current / total) * 100 : 0;
  progressBar.style.width = `${Math.max(percentage, 5)}%`;
  progressText.textContent = `Progresso: ${current} de ${total} resolvidas`;
}

function gradeQuiz() {
  const questionBlocks = document.querySelectorAll(".question-block");
  const results = [];
  let correctCount = 0;

  questionBlocks.forEach((block, qIdx) => {
    const currentQuestion = currentQuizQuestions[qIdx];
    const selectedInput = block.querySelector('input[type="radio"]:checked');
    const selectedIndex = selectedInput ? Number(selectedInput.value) : null;
    const isCorrect = selectedIndex === currentQuestion.correctIdx;

    if (isCorrect) correctCount += 1;

    block.querySelectorAll(".option-label").forEach(label => {
      const answerIndex = Number(label.dataset.answer);
      label.classList.remove("is-correct", "is-wrong", "is-selected");
      if (selectedInput && label.contains(selectedInput)) {
        label.classList.add("is-selected");
      }
      if (answerIndex === currentQuestion.correctIdx) {
        label.classList.add("is-correct");
      }
      if (selectedIndex !== null && answerIndex === selectedIndex && answerIndex !== currentQuestion.correctIdx) {
        label.classList.add("is-wrong");
      }
    });

    results.push({
      subject: currentQuestion.subject,
      question: currentQuestion.statement,
      selected: selectedIndex !== null ? currentQuestion.options[selectedIndex] : "Sem resposta",
      correct: currentQuestion.options[currentQuestion.correctIdx],
      isCorrect
    });
  });

  return {
    title: currentQuizTitle,
    total: currentQuizQuestions.length,
    correct: correctCount,
    percentage: currentQuizQuestions.length ? Math.round((correctCount / currentQuizQuestions.length) * 100) : 0,
    data: results,
    date: new Date().toISOString()
  };
}

function renderResultPanel(result) {
  if (!quizResultPanel || !resultSummaryContainer || !resultDetailList || !resultActions) return;

  quizResultPanel.classList.remove("hidden");
  resultSummaryContainer.innerHTML = `
    <div class="result-summary-card">
      <span class="result-badge ${result.percentage >= 70 ? "result-success" : "result-warning"}">${result.percentage}% de acerto</span>
      <h3>Você acertou <strong>${result.correct}</strong> de <strong>${result.total}</strong> questões</h3>
      <p>Esse simulad<br>foi gerado para <strong>${result.title}</strong>. Revise os itens marcados em vermelho para melhorar seu desempenho.</p>
    </div>
  `;

  resultDetailList.innerHTML = result.data.map((item, index) => `
    <article class="result-row ${item.isCorrect ? "result-row--correct" : "result-row--wrong"}">
      <div class="result-index">${String(index + 1).padStart(2, "0")}</div>
      <div class="result-content">
        <span class="result-subject">${item.subject}</span>
        <p class="result-question">${item.question}</p>
        <div class="result-answers">
          <span class="result-chip ${item.isCorrect ? "chip-correct" : "chip-wrong"}">${item.isCorrect ? "Correta" : "Errada"}</span>
          <strong>Sua resposta:</strong> ${item.selected}<br />
          <strong>Resposta correta:</strong> ${item.correct}
        </div>
      </div>
    </article>
  `).join("");

  resultActions.innerHTML = `
    <button type="button" class="btn btn-action" id="btnSaveResult">Salvar Resultado</button>
    <button type="button" class="btn btn-primary" id="btnExportResult">Exportar para Excel</button>
  `;

  document.getElementById("btnSaveResult").addEventListener("click", () => {
    saveQuizResult(result);
    renderResultsHistory();
  });
  document.getElementById("btnExportResult").addEventListener("click", () => exportResultsToExcel(result));
}

function sanitizeText(value) {
  const text = String(value || "");
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function saveQuizResult(result) {
  const stored = JSON.parse(localStorage.getItem("senaiQuizResults") || "[]");
  const resultWithNote = {
    ...result,
    note: result.note || ""
  };
  stored.unshift(resultWithNote);
  localStorage.setItem("senaiQuizResults", JSON.stringify(stored.slice(0, 20)));
  quizHistory = stored.slice(0, 20);
}

function loadQuizHistory() {
  return JSON.parse(localStorage.getItem("senaiQuizResults") || "[]");
}

function updateHistoryItemNote(index, note) {
  const stored = loadQuizHistory();
  if (!stored[index]) return;
  stored[index].note = note;
  localStorage.setItem("senaiQuizResults", JSON.stringify(stored));
  quizHistory = stored;
  renderResultsHistory();
}

function exportHistoryResultToExcel(result) {
  if (typeof XLSX === "undefined") {
    alert("SheetJS não está carregado. Verifique a conexão de script.");
    return;
  }

  const sheetData = [
    ["Simulado", result.title],
    ["Acertos", `${result.correct} / ${result.total}`],
    ["Percentual", `${result.percentage}%`],
    ["Data", new Date(result.date).toLocaleString("pt-BR")],
    ["Notas do aluno", result.note || ""],
    [],
    ["Questão", "Disciplina", "Resposta do usuário", "Resposta correta", "Status"]
  ];

  result.data.forEach(item => {
    sheetData.push([
      item.question,
      item.subject,
      item.selected,
      item.correct,
      item.isCorrect ? "Correta" : "Errada"
    ]);
  });

  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
  const wsCols = [
    { wch: 36 },
    { wch: 22 },
    { wch: 28 },
    { wch: 28 },
    { wch: 14 }
  ];
  worksheet['!cols'] = wsCols;

  XLSX.utils.book_append_sheet(workbook, worksheet, "Resultado");
  XLSX.writeFile(workbook, `resultado-simulado-${result.title.toLowerCase().replace(/\s+/g, "-")}.xlsx`);
}

function exportAllHistoryToExcel() {
  const saved = loadQuizHistory();
  if (!saved.length) {
    alert("Nenhum resultado salvo para exportar.");
    return;
  }

  const sheetData = [
    ["Histórico de Simulados SENAI"],
    [],
    ["Simulado", "Data", "Acertos", "Percentual", "Nota", "Questão", "Disciplina", "Resposta do usuário", "Resposta correta", "Status"]
  ];

  saved.forEach(result => {
    sheetData.push([
      result.title,
      new Date(result.date).toLocaleString("pt-BR"),
      `${result.correct} / ${result.total}`,
      `${result.percentage}%`,
      result.note || "",
      "",
      "",
      "",
      "",
      ""
    ]);

    result.data.forEach(item => {
      sheetData.push([
        "",
        "",
        "",
        "",
        "",
        item.question,
        item.subject,
        item.selected,
        item.correct,
        item.isCorrect ? "Correta" : "Errada"
      ]);
    });

    sheetData.push([]);
  });

  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
  worksheet['!cols'] = [
    { wch: 32 },
    { wch: 18 },
    { wch: 14 },
    { wch: 14 },
    { wch: 30 },
    { wch: 40 },
    { wch: 24 },
    { wch: 28 },
    { wch: 28 },
    { wch: 14 }
  ];

  const headerRow = 2; // 0-based index; row 3 in spreadsheet
  for (let col = 0; col < 10; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: headerRow, c: col });
    if (worksheet[cellAddress]) {
      worksheet[cellAddress].s = {
        font: { bold: true, color: { rgb: "FFFFFFFF" } },
        fill: { fgColor: { rgb: "FF005CAA" } },
        alignment: { horizontal: "center", vertical: "center" }
      };
    }
  }

  XLSX.utils.book_append_sheet(workbook, worksheet, "Histórico");
  XLSX.writeFile(workbook, `historico-simulados-${new Date().toISOString().slice(0,10)}.xlsx`);
}

function removeQuizHistoryItem(index) {
  const stored = loadQuizHistory();
  stored.splice(index, 1);
  localStorage.setItem("senaiQuizResults", JSON.stringify(stored));
  quizHistory = stored;
  renderResultsHistory();
}

function renderResultsHistory() {
  if (!historyContainer) return;
  quizHistory = loadQuizHistory();

  if (!quizHistory.length) {
    historyContainer.innerHTML = `<p class="history-empty">Nenhum resultado salvo ainda. Complete um simulado e clique em salvar para registrar.</p>`;
    return;
  }

  historyContainer.innerHTML = `
    <div class="history-actions-bar">
      <button type="button" class="btn btn-action btn-wide" id="btnExportAllHistory">Exportar Tudo para Excel</button>
    </div>
    ${quizHistory.map((item, index) => `
    <article class="history-card">
      <div class="history-card-top">
        <div>
          <strong>${item.title}</strong>
          <span>${item.correct}/${item.total} acertos</span>
        </div>
        <div class="history-meta">
          <span>${new Date(item.date).toLocaleString("pt-BR")}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-index="${index}">Excluir</button>
          <button type="button" class="btn btn-action btn-sm" data-export-index="${index}">Exportar</button>
        </div>
      </div>
      <div class="history-note-panel">
        <label for="history-note-${index}">Notas / Rascunho</label>
        <textarea id="history-note-${index}" class="history-note-textarea" placeholder="Adicione observações sobre este simulado...">${sanitizeText(item.note || "")}</textarea>
        <div class="history-note-actions">
          <button type="button" class="btn btn-primary btn-sm" data-save-index="${index}">Salvar Nota</button>
          <button type="button" class="btn btn-secondary btn-sm" data-clear-index="${index}">Limpar</button>
        </div>
      </div>
    </article>
    `).join("")}
  `;

  historyContainer.querySelectorAll("button[data-index]").forEach(button => {
    button.addEventListener("click", () => {
      removeQuizHistoryItem(Number(button.dataset.index));
    });
  });

  historyContainer.querySelectorAll("button[data-save-index]").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.saveIndex);
      const textarea = document.getElementById(`history-note-${index}`);
      if (textarea) {
        updateHistoryItemNote(index, textarea.value);
      }
    });
  });

  historyContainer.querySelectorAll("button[data-clear-index]").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.clearIndex);
      const textarea = document.getElementById(`history-note-${index}`);
      if (textarea) {
        textarea.value = "";
        updateHistoryItemNote(index, "");
      }
    });
  });

  historyContainer.querySelectorAll("button[data-export-index]").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.exportIndex);
      const item = quizHistory[index];
      if (item) exportHistoryResultToExcel(item);
    });
  });

  const exportAllBtn = document.getElementById("btnExportAllHistory");
  if (exportAllBtn) {
    exportAllBtn.addEventListener("click", exportAllHistoryToExcel);
  }
}

function exportResultsToExcel(result) {
  if (typeof XLSX === "undefined") {
    alert("SheetJS não está carregado. Verifique a conexão de script.");
    return;
  }

  const sheetData = [
    ["Simulado", result.title],
    ["Acertos", `${result.correct} / ${result.total}`],
    ["Percentual", `${result.percentage}%`],
    [],
    ["Questão", "Disciplina", "Resposta do usuário", "Resposta correta", "Status"]
  ];

  result.data.forEach(item => {
    sheetData.push([
      item.question,
      item.subject,
      item.selected,
      item.correct,
      item.isCorrect ? "Correta" : "Errada"
    ]);
  });

  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
  XLSX.utils.book_append_sheet(workbook, worksheet, "Resultado");
  XLSX.writeFile(workbook, `resultado-simulado-${result.title.toLowerCase().replace(/\s+/g, "-")}.xlsx`);
}

async function handleQuizGeneration(e) {
  e.preventDefault();
  const targetUrl = inputFaculdade.value.trim();

  if (!targetUrl) {
    inputFaculdade.focus();
    return;
  }

  const questions = await getQuizQuestions(targetUrl);
  const quizResponse = {
    title: parseInstitutionName(targetUrl),
    questions
  };

  buildQuizInterface(quizResponse);
  switchActiveView(viewQuiz);
}

function handleQuizSubmission(e) {
  e.preventDefault();

  const unanswered = getUnansweredQuestionBlocks();
  if (unanswered.length) {
    showQuestionError(unanswered[0]);
    return;
  }

  clearQuestionErrorStates();
  if (formQuiz) formQuiz.classList.add("interactive-quiz-form--hidden");
  const result = gradeQuiz();
  renderResultPanel(result);
}

/**
 * Inicialização dos Eventos Globais
 */
document.addEventListener("DOMContentLoaded", () => {
  if (btnEntrar) btnEntrar.addEventListener("click", () => switchActiveView(viewHome));
  if (btnVoltarHome) btnVoltarHome.addEventListener("click", () => switchActiveView(viewHome));

  if (formFaculdade) formFaculdade.addEventListener("submit", handleQuizGeneration);
  if (formQuiz) formQuiz.addEventListener("submit", handleQuizSubmission);

  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
      const target = item.getAttribute("data-target");
      if (target === "home") {
        switchActiveView(viewHome);
      } else if (target === "dados") {
        renderResultsHistory();
        switchActiveView(viewDados);
      }
    });
  });

  quizHistory = loadQuizHistory();
  renderResultsHistory();
  switchActiveView(viewLogin);
});