function parseInstitutionName(urlInput) {
  try {
    const parsedUrl = new URL(urlInput);
    let domain = parsedUrl.hostname.replace('www.', '');
    const suffixRegex = /\.(com|com\.br|org|org\.br|edu|edu\.br|net|gov|gov\.br|br)$/i;
    domain = domain.replace(suffixRegex, '');
    return domain.toUpperCase();
  } catch {
    return urlInput ? urlInput.toUpperCase() : 'INSTITUIÇÃO';
  }
}

function buildQuestionPrompt(institution) {
  return `Gere seis perguntas de múltipla escolha de vestibular para a instituição ${institution}. Cada pergunta deve conter um enunciado claro, 4 opções e informar em qual índice (0,1,2,3) está a alternativa correta. Retorne apenas um JSON válido com a estrutura [{"subject":"...","statement":"...","options":[...],"correctIdx":0}, ...].`;
}

function normalizeGeminiResponse(responseData) {
  if (Array.isArray(responseData)) {
    return responseData.map(item => ({
      subject: item.subject || 'Geral',
      statement: item.statement || item.prompt || 'Questão de vestibular',
      options: Array.isArray(item.options) ? item.options : [],
      correctIdx: Number.isInteger(item.correctIdx) ? item.correctIdx : 0
    }));
  }

  let rawText = "";

  if (Array.isArray(responseData.predictions) && responseData.predictions.length) {
    const first = responseData.predictions[0];
    if (typeof first.content === 'string') {
      rawText = first.content;
    } else if (Array.isArray(first.content)) {
      rawText = first.content.map(part => part.text || '').join('');
    }
  } else if (Array.isArray(responseData.choices) && responseData.choices.length) {
    const message = responseData.choices[0]?.message;
    if (message?.content) {
      rawText = message.content;
    }
  } else if (Array.isArray(responseData.output) && responseData.output.length) {
    rawText = responseData.output.map(item => item.content?.map(part => part.text || '').join('')).join('');
  } else if (Array.isArray(responseData.candidates) && responseData.candidates.length) {
    const candidate = responseData.candidates[0];
    if (typeof candidate.content === 'string') {
      rawText = candidate.content;
    } else if (Array.isArray(candidate.content)) {
      rawText = candidate.content.map(part => part.text || '').join('');
    } else if (candidate.content?.parts) {
      rawText = candidate.content.parts.map(part => part.text || '').join('');
    }
  }

  if (!rawText) {
    throw new Error('Resposta inválida');
  }

  const parsed = JSON.parse(rawText.trim());
  if (!Array.isArray(parsed)) {
    throw new Error('Resposta inválida');
  }

  return parsed.map(item => ({
    subject: item.subject || 'Geral',
    statement: item.statement || item.prompt || 'Questão de vestibular',
    options: Array.isArray(item.options) ? item.options : [],
    correctIdx: Number.isInteger(item.correctIdx) ? item.correctIdx : 0
  }));
}

function generateVestibularDataset(urlInput) {
  const targetInstitution = parseInstitutionName(urlInput);
  return [
    {
      statement: `Considerando os critérios de avaliação interdisciplinar do vestibular da ${targetInstitution}, a interpretação precisa das matrizes programáticas desempenha um papel crucial. Qual elemento representa o pilar fundamental dessa preparação de alto rendimento?`,
      options: [
        'Análise minuciosa de padrões de provas anteriores e engenharia reversa do edital.',
        'Memorização linear e descontextualizada de dados secundários.',
        'Ignorar tendências estatísticas de cobrança da banca examinadora.',
        'Estudo focado exclusivamente em disciplinas de afinidade pessoal.'
      ],
      correctIdx: 0
    },
    {
      statement: `No cenário de processos seletivos concorridos como o da ${targetInstitution}, a gestão do tempo e o controle cognitivo sob pressão são testados sistematicamente. Sob a ótica de metodologias ágeis de aprendizagem, qual é a conduta ideal nos simulados?`,
      options: [
        'Simular rigorosamente o tempo de prova real, distribuindo blocos cronometrados por questão.',
        'Realizar pausas indeterminadas ao se deparar com questões complexas.',
        'Responder aleatoriamente itens difíceis para acelerar a conclusão do teste.',
        'Não monitorar o tempo gasto em redações ou questões dissertativas.'
      ],
      correctIdx: 0
    },
    {
      statement: `A inteligência artificial aplicada à curadoria de questões da banca ${targetInstitution} indica que competências analíticas têm maior peso relativo na nota final. Diante disso, como otimizar o fluxo de revisão de erros?`,
      options: [
        'Mapear a taxonomia do erro, revisando o conceito fundamental imediatamente através de cartões de estudo.',
        'Descartar a questão errada e focar apenas nas respostas corretas.',
        'Assumir o erro como eventualidade sem registrar recorrências conceituais.',
        'Mudar o foco de estudo para outras áreas sem sanar a lacuna identificada.'
      ],
      correctIdx: 0
    }
  ];
}

function calculateProgressPercentage(current, total) {
  if (total <= 0) return 0;
  return Math.round((current / total) * 100);
}

export { parseInstitutionName, buildQuestionPrompt, normalizeGeminiResponse, generateVestibularDataset, calculateProgressPercentage };
