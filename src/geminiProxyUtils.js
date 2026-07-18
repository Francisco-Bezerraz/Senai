const DEEPSEEK_API_ENDPOINT = 'https://api.deepseek.com/chat/completions';

function buildDeepSeekProxyPayload(prompt) {
  return {
    model: 'deepseek-v4-flash',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: prompt }
    ],
    thinking: { type: 'enabled' },
    reasoning_effort: 'high',
    stream: false
  };
}

export { DEEPSEEK_API_ENDPOINT, buildDeepSeekProxyPayload };