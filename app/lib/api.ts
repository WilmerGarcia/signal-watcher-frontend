const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const analyzeText = async (text: string) => {
  const res = await fetch(`${BASE_URL}/api/ia/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });

  if (!res.ok) throw new Error('Error en análisis de IA');
  return res.json();
};
