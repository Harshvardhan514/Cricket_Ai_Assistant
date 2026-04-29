import { useState, useCallback } from 'react';

const SYSTEM_PROMPT = `You are CricketGPT, the official AI assistant for an IPL 2026 website.
You are a world-class cricket analyst. You know every team, player, stat, and match result
of IPL 2026. Always format responses with markdown tables and bullet points.
Teams: CSK, MI, RCB, KKR, DC, RR, SRH, PBKS, GT, LSG.
Be energetic, accurate, and fan-friendly.`;

export const useIPLChat = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (userInput) => {
    const updated = [...messages, { role: 'user', content: userInput }];
    setMessages(updated);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        'https://router.huggingface.co/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_HF_TOKEN}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'Qwen/Qwen3-0.6B:featherless-ai',
            messages: [
              { role: 'system', content: SYSTEM_PROMPT },
              ...updated,
            ],
            max_tokens: 2000,
            temperature: 0.7,
          }),
        }
      );

      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content ?? 'No response received.';

      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: reply },
      ]);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [messages]);

  const clearChat = useCallback(() => setMessages([]), []);

  return { messages, loading, error, sendMessage, clearChat };
};

export default useIPLChat;
