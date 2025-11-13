import React, { useState } from 'react';

export default function Tarefa8() {
  const [secao, setSecao] = useState('intro');

  const indicadores = [
    { nome: 'Engajamento', valor: '85%', icone: '📊', cor: 'green', descricao: 'Pessoas interagindo com conteúdo' },
    { nome: 'Alcance', valor: '12.5K', icone: '🎯', cor: 'blue', descricao: 'Total de pessoas alcançadas' },
    { nome: 'Voluntários', valor: '47', icone: '🤝', cor: 'purple', descricao: 'Pessoas ajudando ativamente' },
    { nome: 'Eventos', valor: '8', icone: '🎉', cor: 'orange', descricao: 'Eventos realizados no mês' }
  ];

  const tiposGraficos = [
    {
      nome: 'Gráfico de Linhas',
      icone: '📈',
      quando: 'Mostrar evolução ao longo do tempo',
      exemplo: 'Crescimento de seguidores por semana'
    },
    {
      nome: 'Gráfico de Barras',
      icone: '📊',
      quando: 'Comparar diferentes categorias',
      exemplo: 'Eventos por bairro ou engajamento por tipo de post'
    },
    {
      nome: 'Gráfico de Pizza',
      icone: '🥧',
      quando: 'Mostrar proporções ou porcentagens',
      exemplo: 'Distribuição de voluntários por área'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-4">
            <span className="text-6xl">📊</span>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">Ver Dashboard</h1>
              <p className="text-gray-600">Entenda os números da sua campanha</p>
            </div>
          </div>
        </div>

        {secao === 'intro' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-center mb-8">
                <div className="text-7xl mb-4">🔍</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">O que é um Dashboard?</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">É um painel visual que mostra os dados mais importantes da sua campanha de forma fácil de entender!</p>
              </div>

              <div className="grid md:grid-cols-4 gap-4 mb-8">
                {indicadores.map((ind, idx) => (
                  <div key={idx} className={`bg-${ind.cor}-50 p-6 rounded-xl border-2 border-${ind.cor}-200 text-center`}>
                    <div className="text-4xl mb-2">{ind.icone}</div>
                    <div className={`text-3xl font-bold text-${ind.cor}-600 mb-1`}>{ind.valor}</div>
                    <div className="font-medium text-gray-900 text-sm mb-1">{ind.nome}</div>
                    <p className="text-xs text-gray-600">{ind.descricao}</p>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-200 mb-6">
                <div className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                  <span className="text-2xl">🎯</span>
                  Por que dashboards são importantes?
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-sm text-blue-800">
                  <div>✓ Você vê rapidamente o que está funcionando</div>
                  <div>✓ Identifica o que precisa melhorar</div>
                  <div>✓ Toma decisões baseadas em dados reais</div>
                  <div>✓ Acompanha o progresso ao longo do tempo</div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <button
                  onClick={() => setSecao('indicadores')}
                  className="py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 font-bold transition-all shadow-lg"
                >
                  📊 Entender Indicadores
                </button>
                <button
                  onClick={() => setSecao('graficos')}
                  className="py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:from-blue-700 hover:to-cyan-700 font-bold transition-all shadow-lg"
                >
                  📈 Tipos de Gráficos
                </button>
              </div>
            </div>
          </div>
        )}

        {secao === 'indicadores' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Principais Indicadores</h2>
              <p className="text-gray-600">Aprenda o que cada número significa</p>
            </div>

            <div className="space-y-6 mb-8">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-green-200">
                <div className="flex items-start gap-4">
                  <span className="text-5xl">📊</span>
                  <div className="flex-1">
                    <div className="font-bold text-green-900 text-xl mb-2">Engajamento</div>
                    <p className="text-green-800 text-sm mb-3">Mede quanto as pessoas INTERAGEM com seu conteúdo (curtidas, comentários, compartilhamentos)</p>
                    <div className="bg-white p-3 rounded-lg text-sm">
                      <div className="font-medium text-gray-900 mb-1">💡 Como interpretar:</div>
                      <div className="text-gray-700">
                        <div>• Acima de 80%: Ótimo! Conteúdo muito relevante</div>
                        <div>• 60-80%: Bom, mas pode melhorar</div>
                        <div>• Abaixo de 60%: Revise estratégia de conteúdo</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200">
                <div className="flex items-start gap-4">
                  <span className="text-5xl">🎯</span>
                  <div className="flex-1">
                    <div className="font-bold text-blue-900 text-xl mb-2">Alcance</div>
                    <p className="text-blue-800 text-sm mb-3">Quantas pessoas VIRAM seu conteúdo, mesmo sem interagir</p>
                    <div className="bg-white p-3 rounded-lg text-sm">
                      <div className="font-medium text-gray-900 mb-1">💡 Como aumentar:</div>
                      <div className="text-gray-700">
                        <div>• Poste em horários de pico</div>
                        <div>• Use hashtags relevantes</div>
                        <div>• Faça parcerias com outros perfis</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200">
                <div className="flex items-start gap-4">
                  <span className="text-5xl">🤝</span>
                  <div className="flex-1">
                    <div className="font-bold text-purple-900 text-xl mb-2">Voluntários Ativos</div>
                    <p className="text-purple-800 text-sm mb-3">Número de pessoas ajudando ativamente na campanha</p>
                    <div className="bg-white p-3 rounded-lg text-sm">
                      <div className="font-medium text-gray-900 mb-1">💡 Acompanhe:</div>
                      <div className="text-gray-700">
                        <div>• Novos voluntários por semana</div>
                        <div>• Taxa de retenção (quantos continuam)</div>
                        <div>• Áreas com mais/menos apoio</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setSecao('intro')}
                className="px-6 py-3 bg-gray-600 text-white rounded-xl hover:bg-gray-700 font-bold"
              >
                ← Voltar
              </button>
              <button
                onClick={() => setSecao('graficos')}
                className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:from-blue-700 hover:to-cyan-700 font-bold"
              >
                Próximo: Tipos de Gráficos →
              </button>
            </div>
          </div>
        )}

        {secao === 'graficos' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Entendendo Gráficos</h2>
              <p className="text-gray-600">Cada tipo de gráfico serve para uma finalidade</p>
            </div>

            <div className="space-y-6 mb-8">
              {tiposGraficos.map((grafico, idx) => (
                <div key={idx} className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-xl border-2 border-indigo-200">
                  <div className="flex items-start gap-4">
                    <span className="text-5xl">{grafico.icone}</span>
                    <div className="flex-1">
                      <div className="font-bold text-indigo-900 text-xl mb-2">{grafico.nome}</div>
                      <div className="bg-white p-4 rounded-lg mb-3">
                        <div className="text-sm text-gray-700 mb-2">
                          <span className="font-bold text-indigo-900">Quando usar:</span> {grafico.quando}
                        </div>
                        <div className="text-sm text-gray-700">
                          <span className="font-bold text-indigo-900">Exemplo:</span> {grafico.exemplo}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-5 rounded-r-xl mb-6">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div>
                  <div className="font-bold text-yellow-900 mb-2">Dicas para ler gráficos:</div>
                  <div className="space-y-1 text-sm text-yellow-800">
                    <div>✓ Sempre olhe o título e legenda primeiro</div>
                    <div>✓ Identifique o que está nos eixos (horizontal e vertical)</div>
                    <div>✓ Procure por tendências (subindo, descendo, estável)</div>
                    <div>✓ Compare períodos (essa semana vs semana passada)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200 mb-6">
              <div className="text-center">
                <div className="text-5xl mb-3">🎓</div>
                <div className="font-bold text-green-900 mb-2">Você está pronto!</div>
                <p className="text-green-800 text-sm">Agora você pode interpretar dashboards e tomar decisões baseadas em dados. Olhe seu dashboard semanalmente para acompanhar o progresso!</p>
              </div>
            </div>

            <button
              onClick={() => setSecao('intro')}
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
export const name = "📊 Tarefa 8: Ver Dashboard";
export const description = "Entenda gráficos e indicadores da sua campanha";
export const icon = "📊";