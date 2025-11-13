import React, { useState } from 'react';

export default function Tarefa6() {
  const [promessas, setPromessas] = useState([
    { id: 1, texto: '', prioridade: 'alta', concluida: false }
  ]);

  const addPromessa = () => {
    setPromessas([...promessas, { 
      id: promessas.length + 1, 
      texto: '', 
      prioridade: 'media', 
      concluida: false 
    }]);
  };

  const updatePromessa = (id, campo, valor) => {
    setPromessas(promessas.map(p => 
      p.id === id ? { ...p, [campo]: valor } : p
    ));
  };

  const removePromessa = (id) => {
    setPromessas(promessas.filter(p => p.id !== id));
  };

  const exemplos = [
    { area: "Saúde", promessa: "Construir 3 UPAs nos bairros mais carentes", prioridade: "alta" },
    { area: "Educação", promessa: "Implementar escola em tempo integral", prioridade: "alta" },
    { area: "Segurança", promessa: "Instalar 500 câmeras de vigilância", prioridade: "media" },
    { area: "Transporte", promessa: "Criar 20km de ciclovias interligadas", prioridade: "media" },
    { area: "Meio Ambiente", promessa: "Plantar 10 mil árvores em 4 anos", prioridade: "baixa" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-4">
            <span className="text-6xl">🎯</span>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">Lista de Promessas</h1>
              <p className="text-gray-600">Organize suas propostas de forma clara e profissional</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Painel de Criar */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">✏️</span>
                <h2 className="text-2xl font-bold text-gray-900">Suas Promessas</h2>
              </div>
              <p className="text-gray-600 text-sm">Adicione e organize suas propostas de campanha</p>
            </div>

            <div className="space-y-4 mb-6">
              {promessas.map((promessa) => (
                <div key={promessa.id} className="bg-gray-50 p-4 rounded-xl border-2 border-gray-200">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {promessa.id}
                    </div>
                    <input
                      type="text"
                      value={promessa.texto}
                      onChange={(e) => updatePromessa(promessa.id, 'texto', e.target.value)}
                      placeholder="Digite sua promessa aqui..."
                      className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none text-sm"
                    />
                    <button
                      onClick={() => removePromessa(promessa.id)}
                      className="text-red-500 hover:text-red-700 font-bold"
                    >
                      ×
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-2 ml-11">
                    <span className="text-xs text-gray-600">Prioridade:</span>
                    <select
                      value={promessa.prioridade}
                      onChange={(e) => updatePromessa(promessa.id, 'prioridade', e.target.value)}
                      className="text-xs px-2 py-1 border border-gray-300 rounded"
                    >
                      <option value="alta">🔴 Alta</option>
                      <option value="media">🟡 Média</option>
                      <option value="baixa">🟢 Baixa</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={addPromessa}
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 font-bold transition-all shadow-lg mb-4"
            >
              ➕ Adicionar Promessa
            </button>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-xl">
              <div className="flex items-start gap-2">
                <span className="text-xl">💡</span>
                <div>
                  <div className="font-bold text-yellow-900 text-sm mb-1">Dica</div>
                  <p className="text-yellow-800 text-xs">Seja específico! Use números e prazos. Ex: "Construir 5 escolas em 2 anos" é melhor que "Melhorar educação"</p>
                </div>
              </div>
            </div>
          </div>

          {/* Painel de Exemplos e Dicas */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">💡</span>
                <h3 className="text-2xl font-bold text-gray-900">Exemplos</h3>
              </div>
              <p className="text-gray-600 text-sm mb-6">Inspire-se nestas promessas bem estruturadas</p>
              
              <div className="space-y-3">
                {exemplos.map((ex, idx) => (
                  <div key={idx} className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-xl border border-indigo-200">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">
                        {ex.prioridade === 'alta' ? '🔴' : ex.prioridade === 'media' ? '🟡' : '🟢'}
                      </span>
                      <div className="flex-1">
                        <div className="font-bold text-indigo-900 text-sm mb-1">{ex.area}</div>
                        <p className="text-indigo-800 text-sm">{ex.promessa}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">✅</span>
                <h3 className="text-xl font-bold text-gray-900">Como criar boas promessas</h3>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <span className="text-green-600 font-bold">✓</span>
                  <div>
                    <div className="font-bold text-green-900">Seja específico</div>
                    <p className="text-green-800 text-xs">Use números e detalhes concretos</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <span className="text-blue-600 font-bold">✓</span>
                  <div>
                    <div className="font-bold text-blue-900">Defina prazos</div>
                    <p className="text-blue-800 text-xs">Quando pretende realizar?</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                  <span className="text-purple-600 font-bold">✓</span>
                  <div>
                    <div className="font-bold text-purple-900">Mostre benefícios</div>
                    <p className="text-purple-800 text-xs">Como isso ajuda as pessoas?</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                  <span className="text-orange-600 font-bold">✓</span>
                  <div>
                    <div className="font-bold text-orange-900">Seja realista</div>
                    <p className="text-orange-800 text-xs">É possível cumprir?</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl p-6 border-2 border-red-200">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div>
                  <div className="font-bold text-red-900 mb-2">Evite promessas vagas</div>
                  <div className="space-y-1 text-xs text-red-800">
                    <div>✗ "Melhorar a saúde" (muito genérico)</div>
                    <div>✗ "Resolver todos os problemas" (irreal)</div>
                    <div>✗ "Fazer tudo que for necessário" (impreciso)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Metadata exports
export const name = "🎯 Tarefa 6: Lista de Promessas";
export const description = "Organize suas propostas de campanha de forma profissional";
export const icon = "🎯";