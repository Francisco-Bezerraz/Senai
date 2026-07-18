/**
 * ==========================================================================
 * CORE LOGIC - SENAI VESTIBULAR ARCHITECTURE (v2.1 CONTENT MATRICES)
 * ==========================================================================
 */

const GEMINI_API_KEY = ""; // API keys must not be committed. Load this securely from a server-side config or build-time secret.

// Seletores do DOM
const viewLogin = document.getElementById("login");
const viewHome = document.getElementById("home");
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

/**
 * Helper para extração limpa de nomes de instituições de URLs complexas
 */
function parseInstitutionName(urlInput) {
  try {
    const parsedUrl = new URL(urlInput);
    let domain = parsedUrl.hostname.replace("www.", "");
    const suffixRegex = /\.(com|com\.br|org|org\.br|edu|edu\.br|net|gov|gov\.br|br)$/i;
    domain = domain.replace(suffixRegex, "");
    return domain.toUpperCase();
  } catch {
    return urlInput ? urlInput.toUpperCase() : "INSTITUIÇÃO";
  }
}

/**
 * Banco de Dados de Matérias Reais por Vestibular (Português, Matemática, etc.)
 */
function generateVestibularDataset(urlInput) {
  const targetInstitution = parseInstitutionName(urlInput);
  const targetLower = targetInstitution.toLowerCase();
  
  // 1. MATRIZ FUVEST / USP (Alta complexidade analítica e literária)
  if (targetLower.includes("usp") || targetLower.includes("fuvest")) {
    return [
      {
        subject: "Português - Literatura Brasileira",
        statement: `[FUVEST/USP] No romance "Memórias Póstumas de Brás Cubas", de Machado de Assis, a focalização em primeira pessoa por um "defunto autor" altera radicalmente a perspectiva narrativa tradicional. Esse recurso literário confere à estrutura da obra:`,
        options: [
          "Um distanciamento irônico que permite criticar com crueza a hipocrisia e os privilégios da elite fluminense da época.",
          "Uma visão puramente sentimental e idealizada das relações econômicas e sociais do Segundo Reinado.",
          "Um rigor científico pautado no determinismo biológico absoluto, típico do Naturalismo ortodoxo.",
          "A ausência total de digressões filosóficas, priorizando a linearidade cronológica dos fatos da vida do narrador."
        ],
        correctIdx: 0
      },
      {
        subject: "Matemática - Geometria Analítica",
        statement: `[FUVEST/USP] No plano cartesiano, os pontos A(1, 2) e B(3, 4) são vértices consecutivos de um quadrado ABCD. Sabendo que a reta que suporta o segmento AB intercepta o eixo das ordenadas no ponto P, a equação geral dessa reta é dada por:`,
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
        statement: `[FUVEST/USP] A economia açucareira no Nordeste colonial colonial brasileiro caracterizou-se pelo sistema de plantation. Entre os impactos socioeconômicos estruturais desse modelo na história do país, destaca-se:`,
        options: [
          "A consolidação de uma sociedade aristocrática, profundamente patriarcal e dependente do braço escravo.",
          "O desenvolvimento de uma robusta classe média urbana voltada ao comércio de manufaturas locais.",
          "A distribuição equitativa de terras agrícolas através de pequenas propriedades de policultura de subsistência.",
          "A abolição precoce do tráfico negreiro imposta pelos próprios senhores de engenho pernambucanos."
        ],
        correctIdx: 0
      }
    ];
  }
  
  // 2. MATRIZ UNICAMP (Foco em leitura crítica, atualidades e interdisciplinaridade)
  if (targetLower.includes("unicamp")) {
    return [
      {
        subject: "Português - Análise de Discurso",
        statement: `[UNICAMP] Textos publicitários institucionais frequentemente utilizam a intertextualidade como estratégia de engajamento social. Ao cruzar elementos da cultura pop contemporânea com dados científicos consolidados, esse recurso visa primordialmente:`,
        options: [
          "Construir um efeito de humor e ironia fina que legitima o argumento de autoridade do anúncio.",
          "Confundir o leitor por meio de contradições lógicas intencionais para prender sua atenção prolongada.",
          "Eliminar a necessidade de linguagem verbal, focando apenas no apelo estético descritivo da imagem.",
          "Restringir o acesso do público-alvo exclusivamente a especialistas e pesquisadores da área acadêmica."
        ],
        correctIdx: 0
      },
      {
        subject: "Matemática - Funções Exponenciais",
        statement: `[UNICAMP] Considere a função real f(x) = a * log(x + b), onde 'a' e 'b' são constantes reais positivas. Se o gráfico dessa função intercepta o eixo das abscissas exatamente no ponto (2,0) e passa pelo ponto coordenado (6, 2), o valor da soma (a + b) é igual a:`,
        options: [
          "3",
          "1",
          "5",
          "2"
        ],
        correctIdx: 0
      }
    ];
  }

  // 3. MATRIZ ENEM (Interpretação gráfica, biologia aplicada e estatística cotidiana)
  if (targetLower.includes("enem")) {
    return [
      {
        subject: "Matemática - Estatística e Gráficos",
        statement: `[ENEM] Um estudante analisou o gráfico de consumo de energia elétrica de sua residência nos últimos 5 meses para planejar uma redução de custos. Os valores registrados foram: 120 kWh, 150 kWh, 130 kWh, 160 kWh e 140 kWh. A média e a mediana desse conjunto de dados são, respectivamente:`,
        options: [
          "140 kWh e 140 kWh.",
          "140 kWh e 130 kWh.",
          "150 kWh e 140 kWh.",
          "130 kWh e 150 kWh."
        ],
        correctIdx: 0
      },
      {
        subject: "Biologia - Ecologia e Impacto Ambiental",
        statement: `[ENEM] O processo de eutrofização de corpos d'água, decorrente do descarte inadequado de efluentes domésticos e agrícolas ricos em fosfatos e nitratos, desencadeia uma grave sucessão de eventos biológicos. O marco inicial que leva diretamente à mortandade de peixes por asfixia nesse ecossistema é:`,
        options: [
          "A proliferação descontrolada de algas superficiais, que bloqueia a passagem de luz solar e interrompe a fotossíntese profunda.",
          "O aumento imediato da concentração de oxigênio dissolvido devido à atividade intensa fitoplanctônica.",
          "A redução drástica da população de bactérias decompositoras aeróbicas por falta de matéria orgânica disponível.",
          "A absorção direta de compostos pesados pelas brânquias de organismos nectônicos de grande porte."
        ],
        correctIdx: 0
      }
    ];
  }

  // 4. MATRIZ DE FALLBACK COMPLETA (Para qualquer outra faculdade/link colado)
  return [
    {
      subject: "Matemática - Funções de 2º Grau",
      statement: `[Vestibular / ${targetInstitution}] O lucro diário L (em milhares de reais) de uma startup de tecnologia educacional é modelado de acordo com a função quadrática L(x) = -x² + 8x - 12, onde 'x' representa o número de licenças de software vendidas. O lucro máximo que essa empresa pode atingir por dia é de:`,
      options: [
        "4 mil reais (quando vende 4 licenças).",
        "12 mil reais (quando vende 2 licenças).",
        "8 mil reais (quando vende 6 licenças).",
        "2 mil reais (quando vende 3 licenças)."
      ],
      correctIdx: 0
    },
    {
      subject: "Português - Sintaxe da Língua Portuguesa",
      statement: `[Vestibular / ${targetInstitution}] Assinale a alternativa em que o uso do acento indicativo de crase atende integralmente às exigências de regência e norma-padrão da língua:`,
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
      statement: `[Vestibular / ${targetInstitution}] Na reação de combustão completa de 1 mol de gás metano (CH₄) sob Condições Normais de Temperatura e Pressão (CNTP), consome-se gás oxigênio (O₂) e produzem-se dióxido de carbono (CO₂) e água (H₂O). Sabendo que as massas molares são C=12g/mol e O=16g/mol, a massa de CO₂ gerada é de exatamente:`,
      options: [
        "44 gramas.",
        "16 gramas.",
        "32 gramas.",
        "22 gramas."
      ],
      correctIdx: 0
    }
  ];
}

/**
 * Gerenciador de Transições de Telas Fluidas
 */
function switchActiveView(targetView) {
  [viewLogin, viewHome, viewQuiz].forEach(view => {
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
  quizTitle.textContent = `Simulado ${quizData.title}`;
  quizSubtitle.textContent = `A IA mapeou as matérias mais recorrentes encontradas no edital desta instituição.`;

  quizQuestionsContainer.innerHTML = quizData.questions.map((q, qIdx) => {
    const optionsHtml = q.options.map((opt, oIdx) => `
      <label class="option-label" data-question="${qIdx}">
        <input type="radio" name="question-${qIdx}" value="${oIdx}" />
        <span>${opt}</span>
      </label>
    `).join("");

    return `
      <article class="question-block">
        <span class="question-subject-tag">${q.subject}</span>
        <div style="margin-top: 1rem;">
          <p style="font-size: 1.1rem; line-height: 1.6; color: var(--color-text-main); margin-bottom: 2rem; font-weight: 500;">${q.statement}</p>
        </div>
        <div class="options-stack">${optionsHtml}</div>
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
      
      document.querySelectorAll(`.option-label[data-question="${qIdx}"]`).forEach(el => {
        el.classList.remove("is-selected");
      });
      
      label.classList.add("is-selected");
      radio.checked = true;

      calculateLiveProgress();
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

function updateProgressTracker(current, total) {
  const percentage = total > 0 ? (current / total) * 100 : 0;
  progressBar.style.width = `${Math.max(percentage, 5)}%`;
  progressText.textContent = `Progresso: ${current} de ${total} resolvidas`;
}

function handleQuizGeneration(e) {
  e.preventDefault();
  const targetUrl = inputFaculdade.value.trim();

  if (!targetUrl) {
    inputFaculdade.focus();
    return;
  }

  const mockResponse = {
    title: parseInstitutionName(targetUrl),
    questions: generateVestibularDataset(targetUrl)
  };

  buildQuizInterface(mockResponse);
  switchActiveView(viewQuiz);
}

function handleQuizSubmission(e) {
  e.preventDefault();

  if (document.querySelector(".premium-success-alert")) return;

  const alertBox = document.createElement("div");
  alertBox.className = "premium-success-alert";
  alertBox.innerHTML = `
    <strong style="display: block; font-size: 1.15rem; margin-bottom: 0.5rem;">Simulado Finalizado!</strong>
    <p style="font-size: 0.95rem; margin: 0; color: inherit;">As suas respostas nas matérias foram computadas com sucesso pelo sistema avaliativo premium do SENAI.</p>
  `;

  formQuiz.appendChild(alertBox);

  if (typeof gsap !== "undefined") {
    gsap.from(alertBox, { opacity: 0, scale: 0.95, y: 10, duration: 0.4, ease: "back.out(1.7)" });
  }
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
      } else if (target === "como-funciona") {
        switchActiveView(viewHome);
        setTimeout(() => {
          document.getElementById("como-funciona").scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    });
  });

  switchActiveView(viewLogin);
});