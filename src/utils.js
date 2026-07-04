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

export { parseInstitutionName, generateVestibularDataset, calculateProgressPercentage };
