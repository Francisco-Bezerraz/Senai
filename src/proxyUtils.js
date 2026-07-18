export function buildGeminiPrompt(institution) {
  return `Gere seis perguntas de múltipla escolha de vestibular para a instituição ${institution}. Cada pergunta deve conter um enunciado claro, 4 opções e informar em qual índice (0,1,2,3) está a alternativa correta. Retorne apenas um JSON válido com a estrutura [{"subject":"...","statement":"...","options":[...],"correctIdx":0}, ...].`;
}

export function parseInstitutionName(urlInput) {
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
