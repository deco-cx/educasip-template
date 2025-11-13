import React, { useState } from 'react';

export default function Tarefa4() {
  const [etapa, setEtapa] = useState('intro');
  const [proposta, setProposta] = useState('');

  const exemplosPrompts = [
    {
      titulo: "Proposta de Saúde",
      prompt: "Me ajude a escrever uma proposta de campanha sobre melhorias na saúde pública da minha cidade. Inclua: construção de UPA, mais médicos e equipamentos modernos."
    },
    {
      titulo: "Proposta de Educação",
      prompt: "Crie uma proposta sobre educação incluindo: mais escolas em tempo integral, formação de professores e tecnologia nas salas de aula."
    },
    {
      titulo: "Proposta de Segurança",
      prompt: "Escreva uma proposta focada em segurança pública com: mais policiamento, câmeras de vigilância e iluminação LED nas ruas."
    },
    {
      titulo: "Proposta de Transporte",
      prompt: "Elabore uma proposta sobre mobilidade urbana: mais ônibus, ciclovias e aplicativo para acompanhar horários."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-4">
            <span className="text-6xl">✍️</span>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">Criar Proposta com IA</h1>
              <p className="text-gray-600">A IA escreve, você apenas orienta!</p>
            </div>
          </div>
        </div>

        {/* Introdução */}
        {etapa === 'intro' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-center mb-6">
                <div className="text-7xl mb-4">🚀</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Como funciona?</h2>
                <p className="text-gray-600">A IA pode escrever propostas profissionais em segundos!</p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="bg-blue-50 p-6 rounded-xl text-center">
                  <div className="text-4xl mb-3">1️⃣</div>
                  <div className="font-bold text-blue-900 mb-2">Você pede</div>
                  <p className="text-blue-800 text-sm">Diz o tema e o que quer incluir</p>
                </div>
                <div className="bg-purple-50 p-6 rounded-xl text-center">
                  <div className="text-4xl mb-3">2️⃣</div>
                  <div className="font-bold text-purple-900 mb-2">IA escreve</div>
                  <p className="text-purple-800 text-sm">Cria um texto completo e profissional</p>
                </div>
                <div className="bg-green-50 p-6 rounded-xl text-center">
                  <div className="text-4xl mb-3">3️⃣</div>
                  <div className="font-bold text-green-900 mb-2">Você ajusta</div>
                  <p className="text-green-800 text-sm">Personaliza com seu estilo</p>
                </div>
              </div>

              <button
                onClick={() => setEtapa('exemplos')}
                className="w-full py-4 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-xl hover:from-orange-700 hover:to-amber-700 font-bold text-lg transition-all shadow-lg"
              >
                Ver Exemplos de Pedidos →
              </button>
            </div>
          </div>
        )}

        {/* Exemplos */}
        {etapa === 'exemplos' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-center mb-6">
                <div className="text-6xl mb-3">💬</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Exemplos de Pedidos</h2>
                <p className="text-gray-600">Copie um exemplo e adapte para sua realidade!</p>
              </div>

              <div className="space-y-4 mb-8">
                {exemplosPrompts.map((exemplo, idx) => (
                  <div key={idx} className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-2 border-orange-200">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-orange-900 mb-2">{exemplo.titulo}</div>
                        <div className="bg-white p-4 rounded-lg text-sm text-gray-700 mb-3">
                          "{exemplo.prompt}"
                        </div>
                        <button
                          onClick={() => {
                            setProposta(exemplo.prompt);
                            setEtapa('como-usar');
                          }}
                          className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                        >
                          📋 Copiar este exemplo
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-5 rounded-r-xl mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <div className="font-bold text-yellow-900 mb-1">Dica de Ouro</div>
                    <p className="text-yellow-800 text-sm">Quanto mais detalhes você der, melhor será a proposta! Inclua números, locais específicos e benefícios concretos.</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setEtapa('intro')}
                  className="px-6 py-3 bg-gray-600 text-white rounded-xl hover:bg-gray-700 font-bold"
                >
                  ← Voltar
                </button>
                <button
                  onClick={() => setEtapa('como-usar')}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-xl hover:from-orange-700 hover:to-amber-700 font-bold transition-all"
                >
                  Próximo: Como Usar →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Como Usar */}
        {etapa === 'como-usar' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-center mb-8">
                <div className="text-6xl mb-3">🎯</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Passo a Passo</h2>
                <p className="text-gray-600">Siga estas etapas para criar sua proposta</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex gap-4 p-5 bg-blue-50 rounded-xl border-2 border-blue-200">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                  <div>
                    <div className="font-bold text-blue-900 mb-1">Vá para os Agents</div>
                    <p className="text-blue-800 text-sm">No menu lateral, clique em 🤖 Agents</p>
                  </div>
                </div>

                <div className="flex gap-4 p-5 bg-purple-50 rounded-xl border-2 border-purple-200">
                  <div className="flex-shrink-0 w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <div>
                    <div className="font-bold text-purple-900 mb-1">Escolha um Agent</div>
                    <p className="text-purple-800 text-sm">Qualquer Agent pode ajudar a escrever propostas!</p>
                  </div>
                </div>

                <div className="flex gap-4 p-5 bg-green-50 rounded-xl border-2 border-green-200">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                  <div className="flex-1">
                    <div className="font-bold text-green-900 mb-2">Cole seu pedido no chat</div>
                    {proposta && (
                      <div className="bg-white p-4 rounded-lg text-sm text-gray-700 mb-2 border border-green-300">
                        <div className="text-xs text-green-600 mb-1">Você pode copiar este:</div>
                        {proposta}
                      </div>
                    )}
                    <p className="text-green-800 text-sm">A IA vai criar uma proposta completa em segundos!</p>
                  </div>
                </div>

                <div className="flex gap-4 p-5 bg-orange-50 rounded-xl border-2 border-orange-200">
                  <div className="flex-shrink-0 w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">4</div>
                  <div>
                    <div className="font-bold text-orange-900 mb-1">Copie e personalize</div>
                    <p className="text-orange-800 text-sm">Copie o texto e cole em um documento. Ajuste com suas palavras!</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-green-200 mb-6">
                <div className="text-center">
                  <div className="text-4xl mb-3">✨</div>
                  <div className="font-bold text-green-900 mb-2">Pronto para começar?</div>
                  <p className="text-green-800 text-sm mb-4">Você já sabe tudo que precisa!</p>
                  <div className="text-xs text-green-700">
                    💡 Lembre-se: A IA é sua assistente, você é o chefe!
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setEtapa('exemplos')}
                  className="px-6 py-3 bg-gray-600 text-white rounded-xl hover:bg-gray-700 font-bold"
                >
                  ← Voltar
                </button>
                <button
                  onClick={() => setEtapa('intro')}
                  className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 font-bold transition-all shadow-lg"
                >
                  ✅ Entendi! Voltar ao Início
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Metadata exports
export const name = "✍️ Tarefa 4: Proposta com IA";
export const description = "Deixe a IA escrever propostas profissionais para você";
export const icon = "✍️";