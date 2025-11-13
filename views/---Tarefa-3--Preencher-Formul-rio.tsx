import React, { useState } from 'react';

export default function Tarefa3() {
  const [passo, setPasso] = useState(1);
  const [formDemo, setFormDemo] = useState({
    nome: '',
    cargo: '',
    cidade: ''
  });

  const passos = [
    {
      numero: 1,
      titulo: "O que são formulários?",
      descricao: "Campos onde você digita informações organizadas",
      imagem: "📋"
    },
    {
      numero: 2,
      titulo: "Pratique preenchendo",
      descricao: "Preencha o formulário de exemplo abaixo",
      imagem: "✏️"
    },
    {
      numero: 3,
      titulo: "Entenda os campos obrigatórios",
      descricao: "Campos com * precisam ser preenchidos",
      imagem: "⭐"
    },
    {
      numero: 4,
      titulo: "Sempre salve ao terminar",
      descricao: "Não esqueça de clicar no botão Salvar!",
      imagem: "💾"
    }
  ];

  const passoAtual = passos[passo - 1];
  const formularioCompleto = formDemo.nome && formDemo.cargo && formDemo.cidade;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-6xl">📋</span>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">Preencher Formulário</h1>
              <p className="text-gray-600">Aprenda a organizar suas informações</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-green-600">{passo}/4</div>
              <div className="text-sm text-gray-600">Passos</div>
            </div>
          </div>
          
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500"
              style={{ width: `${(passo / 4) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-8 text-center">
            <div className="text-8xl mb-4">{passoAtual.imagem}</div>
            <div className="text-green-200 text-sm font-medium mb-2">Passo {passoAtual.numero}</div>
            <h2 className="text-3xl font-bold mb-3">{passoAtual.titulo}</h2>
            <p className="text-green-100 text-lg">{passoAtual.descricao}</p>
          </div>

          <div className="p-8">
            {passo === 1 && (
              <div className="space-y-4">
                <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
                  <div className="font-bold text-green-900 mb-2">🎯 Para que servem?</div>
                  <p className="text-green-800 text-sm">Formulários organizam informações de forma estruturada. É como preencher uma ficha!</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-200">
                  <div className="font-bold text-blue-900 mb-3">📝 Exemplos de uso:</div>
                  <div className="space-y-2 text-sm text-blue-800">
                    <div>• Cadastrar candidatos</div>
                    <div>• Registrar voluntários</div>
                    <div>• Coletar feedback</div>
                    <div>• Organizar eventos</div>
                  </div>
                </div>
              </div>
            )}

            {passo === 2 && (
              <div className="space-y-6">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-xl">
                  <div className="flex items-center gap-2 text-yellow-900 font-bold mb-1">
                    <span>💡</span>
                    Pratique aqui!
                  </div>
                  <p className="text-yellow-800 text-sm">Preencha o formulário abaixo para praticar</p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border-2 border-gray-200">
                  <div className="font-bold text-gray-900 mb-4">📋 Formulário de Prática</div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nome Completo <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formDemo.nome}
                        onChange={(e) => setFormDemo({...formDemo, nome: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none"
                        placeholder="Digite seu nome"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cargo/Função <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formDemo.cargo}
                        onChange={(e) => setFormDemo({...formDemo, cargo: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none"
                        placeholder="Ex: Vereador, Coordenador..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cidade <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formDemo.cidade}
                        onChange={(e) => setFormDemo({...formDemo, cidade: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none"
                        placeholder="Sua cidade"
                      />
                    </div>
                  </div>

                  {formularioCompleto && (
                    <div className="mt-4 p-4 bg-green-100 border border-green-300 rounded-lg">
                      <div className="text-green-800 font-bold">✅ Formulário completo!</div>
                      <p className="text-green-700 text-sm">Você preencheu todos os campos obrigatórios</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {passo === 3 && (
              <div className="space-y-4">
                <div className="bg-red-50 p-6 rounded-xl border-2 border-red-200">
                  <div className="font-bold text-red-900 mb-2 flex items-center gap-2">
                    <span className="text-2xl">⭐</span>
                    Campos com asterisco (*)
                  </div>
                  <p className="text-red-800 text-sm mb-3">O asterisco vermelho significa que o campo é OBRIGATÓRIO. Você precisa preencher para poder salvar!</p>
                  <div className="bg-white p-3 rounded-lg text-sm">
                    <div className="text-gray-700 mb-1">Exemplo:</div>
                    <div className="text-gray-900 font-mono">Nome <span className="text-red-500">*</span> ← Obrigatório</div>
                    <div className="text-gray-900 font-mono">Telefone ← Opcional</div>
                  </div>
                </div>

                <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-200">
                  <div className="font-bold text-blue-900 mb-2">💡 Dica importante:</div>
                  <p className="text-blue-800 text-sm">Campos opcionais (sem *) podem ficar em branco se você não tiver a informação no momento.</p>
                </div>
              </div>
            )}

            {passo === 4 && (
              <div className="space-y-4">
                <div className="bg-orange-50 p-6 rounded-xl border-2 border-orange-200">
                  <div className="font-bold text-orange-900 mb-2 flex items-center gap-2">
                    <span className="text-2xl">💾</span>
                    SEMPRE salve!
                  </div>
                  <p className="text-orange-800 text-sm mb-4">Se você fechar a página sem salvar, TODO o trabalho é perdido!</p>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-sm text-gray-700 mb-2">Onde encontrar o botão Salvar:</div>
                    <div className="space-y-1 text-xs">
                      <div>✓ Geralmente no canto inferior direito</div>
                      <div>✓ Botão azul ou verde com texto "Save" ou "Salvar"</div>
                      <div>✓ Pode usar Ctrl+S (atalho de teclado)</div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
                  <div className="font-bold text-green-900 mb-2">✅ Checklist antes de salvar:</div>
                  <div className="space-y-2 text-sm text-green-800">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      Todos os campos com * preenchidos
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      Informações corretas
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      Revisei o que escrevi
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-4 mt-8">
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
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 font-bold transition-all shadow-lg"
                >
                  Próximo Passo →
                </button>
              ) : (
                <button
                  onClick={() => setPasso(1)}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 font-bold transition-all shadow-lg"
                >
                  ✅ Entendi! Voltar ao Início
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Metadata exports
export const name = "📋 Tarefa 3: Preencher Formulário";
export const description = "Complete seu perfil e aprenda a usar formulários";
export const icon = "📋";