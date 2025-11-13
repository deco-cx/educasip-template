import React, { useState } from 'react';

export default function Tarefa2() {
  const [passo, setPasso] = useState(1);
  const [concluido, setConcluido] = useState(false);

  const passos = [
    {
      numero: 1,
      titulo: "Encontre os Agents",
      descricao: "No menu lateral, procure por 🤖 Agents",
      dica: "Os Agents são assistentes de IA prontos para te ajudar!",
      imagem: "🤖"
    },
    {
      numero: 2,
      titulo: "Escolha um Agent",
      descricao: "Clique em qualquer Agent da lista",
      dica: "Comece com um que tenha nome interessante!",
      imagem: "👆"
    },
    {
      numero: 3,
      titulo: "Faça uma pergunta",
      descricao: "Digite sua dúvida ou pedido no chat",
      dica: "Seja natural! A IA entende português normal",
      imagem: "💬"
    },
    {
      numero: 4,
      titulo: "Leia a resposta",
      descricao: "A IA vai responder em segundos",
      dica: "Pode fazer quantas perguntas quiser!",
      imagem: "📖"
    }
  ];

  const exemplos = [
    "Como fazer uma boa campanha eleitoral?",
    "Me ajude a escrever um texto para redes sociais",
    "Quais são as melhores estratégias de comunicação?",
    "Como organizar uma equipe de campanha?"
  ];

  const passoAtual = passos[passo - 1];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-6xl">🤖</span>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">Conversar com IA</h1>
              <p className="text-gray-600">Tenha um assistente inteligente ao seu lado</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-purple-600">{passo}/4</div>
              <div className="text-sm text-gray-600">Passos</div>
            </div>
          </div>
          
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
              style={{ width: `${(passo / 4) * 100}%` }}
            />
          </div>
        </div>

        {!concluido ? (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 text-center">
              <div className="text-8xl mb-4">{passoAtual.imagem}</div>
              <div className="text-purple-200 text-sm font-medium mb-2">Passo {passoAtual.numero}</div>
              <h2 className="text-3xl font-bold mb-3">{passoAtual.titulo}</h2>
              <p className="text-purple-100 text-lg">{passoAtual.descricao}</p>
            </div>

            <div className="p-8">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-5 rounded-r-xl mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">💡</span>
                  <div>
                    <div className="font-bold text-yellow-900 mb-1">Dica</div>
                    <p className="text-yellow-800">{passoAtual.dica}</p>
                  </div>
                </div>
              </div>

              {passo === 1 && (
                <div className="bg-purple-50 p-6 rounded-xl border-2 border-purple-200 mb-6">
                  <div className="font-bold text-purple-900 mb-2">🎯 O que é um Agent?</div>
                  <p className="text-purple-800 text-sm mb-3">É uma IA especialista que pode te ajudar em tarefas específicas. Cada Agent tem uma função diferente!</p>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-sm text-gray-700">Exemplos de Agents:</div>
                    <div className="mt-2 space-y-1 text-xs">
                      <div>🧠 AI Learning Assistant - Ensina sobre IA</div>
                      <div>🐙 GitHub Tutor - Ajuda com Git e GitHub</div>
                      <div>🤖 Deco.chat Guide - Explica a plataforma</div>
                    </div>
                  </div>
                </div>
              )}

              {passo === 3 && (
                <div className="bg-pink-50 p-6 rounded-xl border-2 border-pink-200 mb-6">
                  <div className="font-bold text-pink-900 mb-3">📝 Exemplos de perguntas:</div>
                  <div className="space-y-2">
                    {exemplos.map((exemplo, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-lg text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-pink-600">→</span>
                        {exemplo}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {passo === 4 && (
                <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200 mb-6">
                  <div className="font-bold text-green-900 mb-2">✨ Dicas importantes:</div>
                  <div className="space-y-2 text-sm text-green-800">
                    <div className="flex items-start gap-2">
                      <span>✓</span>
                      <span>A IA NUNCA se cansa - pode conversar o quanto quiser!</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span>✓</span>
                      <span>Não existe pergunta boba - pergunte tudo!</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span>✓</span>
                      <span>Se não entender a resposta, peça para explicar de forma mais simples</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4">
                {passo > 1 && (
                  <button
                    onClick={() => setPasso(passo - 1)}
                    className="px-6 py-3 bg-gray-600 text-white rounded-xl hover:bg-gray-700 font-bold transition-all"
                  >
                    ← Anterior
                  </button>
                )}
                
                {passo < 4 ? (
                  <button
                    onClick={() => setPasso(passo + 1)}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 font-bold transition-all shadow-lg"
                  >
                    Próximo Passo →
                  </button>
                ) : (
                  <button
                    onClick={() => setConcluido(true)}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 font-bold transition-all shadow-lg"
                  >
                    ✅ Concluir Tarefa
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="text-8xl mb-6">🎉</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Você dominou a IA!</h2>
            <p className="text-xl text-gray-700 mb-8">Agora você tem um assistente inteligente 24/7!</p>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl mb-6">
              <div className="font-bold text-gray-900 mb-2">🎯 O que você aprendeu:</div>
              <div className="grid grid-cols-2 gap-3 text-sm text-left">
                <div>✓ Encontrar Agents</div>
                <div>✓ Fazer perguntas</div>
                <div>✓ Conversar naturalmente</div>
                <div>✓ Usar IA como ferramenta</div>
              </div>
            </div>
            <button
              onClick={() => { setPasso(1); setConcluido(false); }}
              className="px-8 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 font-bold"
            >
              🔄 Revisar Passos
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Metadata exports
export const name = "🤖 Tarefa 2: Conversar com IA";
export const description = "Use Inteligência Artificial como assistente pessoal";
export const icon = "🤖";