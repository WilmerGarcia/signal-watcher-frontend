'use client';

import { useState } from 'react';
import { analyzeText } from './lib/api';

type AnalysisResult = {
  summary: string;
  severity: string;
  suggestion: string;
};

export default function Home() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const res = await analyzeText(text);
      setResult(res);
    } catch (error) {
      console.error(error);
      alert('Error al contactar a la IA');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="p-6 max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Simular Evento con IA</h1>

      <textarea
        placeholder="Ingresa el evento aquí..."
        className="w-full h-40 border p-3 rounded"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        disabled={loading}
      >
        {loading ? 'Analizando...' : 'Enviar a GPT-4'}
      </button>

      {result && (
        <div className="bg-gray-100 border p-4 rounded space-y-2">
          <p><strong>Resumen:</strong> {result.summary}</p>
          <p><strong>Severidad:</strong> {result.severity}</p>
          <p><strong>Sugerencia:</strong> {result.suggestion}</p>
        </div>
      )}
    </main>
  );
}
