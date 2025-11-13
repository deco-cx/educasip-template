import React, { useState } from 'react';

export default function Tarefa7() {
  const [etapa, setEtapa] = useState('intro');
  const [pedido, setPedido] = useState({
    tipo: 'material',
    titulo: '',
    descricao: '',
    prioridade: 'normal',
    prazo: ''
  });

  const tiposPedido = [
    { id: 'material', nome: 'Material de Campanha', icone: '📰', cor: 'blue' },
    { id: 'evento', nome: 'Organizar Evento', icone: '🎉', cor: 'purple' },
    { id: 'design', nome: 'Design/Arte', icone: '🎨', cor: 'pink' },
    { id: 'transporte', nome: 'Transporte/Logística', icone: '🚗', cor: 'green' },
    { id: 'voluntario', nome: 'Voluntários', icone: '🤝', cor: 'orange' },
    { id: 'outro', nome: 'Outro', icone: '📝', cor: 'gray' }
  ];

  const exemplosPedidos = [
    {
      tipo: 'Material de Campanha',
      titulo: 'Panfletos para caminhada',
      descricao: 'Preciso de 5.000 panfletos para distribuição no bairro Centro no próximo sábado',
      prioridade: 'alta'
    },
    {
      tipo: 'Design/Arte',
      titulo: 'Arte para redes sociais',
      descricao: 'Card de Instagram anunciando reunião com moradores. Incluir data, hora e local',
      prioridade: 'normal'
    },
    {
      tipo: 'Transporte',
      titulo: 'Van para evento',
      descricao: 'Transporte para 15 pessoas até o evento no Ginásio Municipal dia 20/12 às 18h',
      prioridade: 'normal'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-4">
            <span className="text-6xl">👥</span>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">Pedir Ajuda à Equipe</h1>
              <p className="text-gray-600">Organize solicitações e gerencie apoio</p>
            </div>
          </div>
        </div>

        {etapa === 'intro' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="text-7xl mb-4">💬</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Como Pedir Ajuda</h2>
              <p className="text-gray-600">Um pedido bem feito facilita o trabalho da equipe!</p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 p-6 rounded-xl text-center border-2 border-blue-200">
                <div className="text-4xl mb-3">1️⃣</div>
                <div className="font-bold text-blue-900 mb-2">Seja claro</div>
                <p className="text-blue-800 text-sm">Explique exatamente o que precisa</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl text-center border-2 border-purple-200">
                <div className="text-4xl mb-3">2️⃣</div>
                <div className="font-bold text-purple-900 mb-2">Dê detalhes</div>
                <p className="text-purple-800 text-sm">Quantidade, prazo, local...</p>
              </div>
              <div className="bg-green-50 p-6 rounded-xl text-center border-2 border-green-200">
                <div className="text-4xl mb-3">3️⃣</div>
                <div className="font-bold text-green-900 mb-2">Defina prioridade</div>
                <p className="text-green-800 text-sm">Urgente? Normal? Pode esperar?</p>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-5 rounded-r-xl mb-6">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div>
                  <div className="font-bold text-yellow-900 mb-1">Lembre-se</div>
                  <p className="text-yellow-800 text-sm">Quanto mais informações você der, mais rápido e melhor será o atendimento!</p>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <button
                onClick={() => setEtapa('exemplos')}
                className="py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:from-blue-700 hover:to-cyan-700 font-bold transition-all shadow-lg"
              >
                📖 Ver Exemplos
              </button>
              <button
                onClick={() => setEtapa('tipos')}
                className="py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 font-bold transition-all shadow-lg"
              >
                🎯 Tipos de Pedidos
              </button>
            </div>
          </div>
        )}

        {etapa === 'tipos' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Tipos de Solicitações</h2>
              <p className="text-gray-600">Escolha a categoria do seu pedido</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {tiposPedido.map((tipo) => (
                <div 
                  key={tipo.id}
                  className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    pedido.tipo === tipo.id
                      ? `bg-${tipo.cor}-50 border-${tipo.cor}-400 scale-105`
                      : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setPedido({...pedido, tipo: tipo.id})}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{tipo.icone}</span>
                    <div className="flex-1">
                      <div className="font-bold text-gray-900">{tipo.nome}</div>
                    </div>
                    {pedido.tipo === tipo.id && <span className="text-2xl">✓</span>}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-xl border-2 border-indigo-200 mb-6">
              <div className="font-bold text-indigo-900 mb-3">📝 O que incluir no pedido:</div>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-indigo-800">
                  <span>✓</span>
                  <span>Título claro e objetivo</span>
                </div>
                <div className="flex items-center gap-2 text-indigo-800">
                  <span>✓</span>
                  <span>Descrição detalhada</span>
                </div>
                <div className="flex items-center gap-2 text-indigo-800">
                  <span>✓</span>
                  <span>Quantidade (se aplicável)</span>
                </div>
                <div className="flex items-center gap-2 text-indigo-800">
                  <span>✓</span>
                  <span>Prazo/Data necessária</span>
                </div>
                <div className="flex items-center gap-2 text-indigo-800">
                  <span>✓</span>
                  <span>Local (se aplicável)</span>
                </div>
                <div className="flex items-center gap-2 text-indigo-800">
                  <span>✓</span>
                  <span>Nível de prioridade</span>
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
                onClick={() => setEtapa('exemplos')}
                className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:from-blue-700 hover:to-cyan-700 font-bold"
              >
                Ver Exemplos →
              </button>
            </div>
          </div>
        )}

        {etapa === 'exemplos' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Exemplos de Pedidos</h2>
              <p className="text-gray-600">Veja como estruturar seus pedidos</p>
            </div>

            <div className="space-y-4 mb-8">
              {exemplosPedidos.map((ex, idx) => (
                <div key={idx} className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                          {ex.tipo}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          ex.prioridade === 'alta' 
                            ? 'bg-red-100 text-red-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {ex.prioridade === 'alta' ? '🔴 Alta' : '🟡 Normal'}
                        </span>
                      </div>
                      <div className="font-bold text-gray-900 mb-2">{ex.titulo}</div>
                      <p className="text-gray-700 text-sm">{ex.descricao}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200 mb-6">
              <div className="flex items-start gap-3 mb-4">
                <span className="text-2xl">✅</span>
                <div>
                  <div className="font-bold text-green-900 mb-2">Boas práticas:</div>
                  <div className="space-y-2 text-sm text-green-800">
                    <div>✓ Use títulos descritivos ("Panfletos para evento X" em vez de "Preciso de material")</div>
                    <div>✓ Inclua números quando aplicável (quantidade, horário, endereço)</div>
                    <div>✓ Seja realista com prazos (dê tempo à equipe para organizar)</div>
                    <div>✓ Explique o contexto (para que é, onde será usado)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-red-50 p-6 rounded-xl border-2 border-red-200 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⛔</span>
                <div>
                  <div className="font-bold text-red-900 mb-2">Evite:</div>
                  <div className="space-y-1 text-sm text-red-800">
                    <div>✗ Pedidos vagos: "Preciso de ajuda com negocinho"</div>
                    <div>✗ Sem prazo: "Quando puder, sem pressa"</div>
                    <div>✗ Última hora: "Preciso para hoje!" (sempre que possível, planeje)</div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setEtapa('intro')}
              className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 font-bold transition-all shadow-lg"
            >
              ✅ Entendi! Voltar ao Início
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Metadata exports
export const name = "👥 Tarefa 7: Pedir Ajuda à Equipe";
export const description = "Organize solicitações e gerencie sua equipe de forma eficiente";
export const icon = "👥";