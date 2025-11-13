import React, { useState } from 'react';

export default function Tarefa1() {
  const [passo, setPasso] = useState(1);
  const [concluido, setConcluido] = useState(false);

  const passos = [
    {
      numero: 1,
      titulo: "Encontre o menu Documents",
      descricao: "No menu lateral esquerdo, procure pelo ícone 📄 Documents",
      dica: "É um dos primeiros itens do menu!",
      imagem: "📄"
    },
    {
      numero: 2,
      titulo: "Clique em 'Create Document'",
      descricao: "No canto superior direito, você verá um botão azul",
      dica: "O botão tem um símbolo de '+' ao lado",
      imagem: "➕"
    },
    {
      numero: 3,
      titulo: "Dê um nome ao documento",
      descricao: "Escolha um título que faça sentido para você",
      dica: "Exemplo: 'Minhas Ideias' ou 'Agenda Semanal'",
      imagem: "✏️"
    },
    {
      numero: 4,
      titulo: "Escreva o conteúdo",
      descricao: "Digite o texto que você quer salvar",
      dica: "Pode escrever qualquer coisa! É só para praticar",
      imagem: "📝"
    },
    {
      numero: 5,
      titulo: "Salve o documento",
      descricao: "Clique no botão 'Save' ou use Ctrl+S",
      dica: "Pronto! Seu primeiro documento está salvo!",
      imagem: "💾"
    }
  ];

  const passoAtual = passos[passo - 1];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-6xl">📝</span>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">Meu Primeiro Documento</h1>
              <p className="text-gray-600">Aprenda a criar e salvar documentos</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-blue-600">{passo}/5</div>
              <div className="text-sm text-gray-600">Passos</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
              style={{ width: `${(passo / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Conteúdo do Passo */}
        {!concluido ? (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 text-center">
              <div className="text-8xl mb-4">{passoAtual.imagem}</div>
              <div className="text-blue-200 text-sm font-medium mb-2">Passo {passoAtual.numero}</div>
              <h2 className="text-3xl font-bold mb-3">{passoAtual.titulo}</h2>
              <p className="text-blue-100 text-lg">{passoAtual.descricao}</p>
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
                <div className="space-y-4 mb-6">
                  <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-200">
                    <div className="font-bold text-blue-900 mb-2">🎯 O que é um Documento?</div>
                    <p className="text-blue-800 text-sm">É como um arquivo de texto onde você pode escrever e salvar informações. Perfeito para guardar ideias, listas, anotações e muito mais!</p>
                  </div>
                </div>
              )}

              {passo === 3 && (
                <div className="space-y-4 mb-6">
                  <div className="bg-purple-50 p-6 rounded-xl border-2 border-purple-200">
                    <div className="font-bold text-purple-900 mb-3">📌 Ideias de nomes:</div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="bg-white p-3 rounded-lg">📅 Agenda da Semana</div>
                      <div className="bg-white p-3 rounded-lg">💭 Minhas Ideias</div>
                      <div className="bg-white p-3 rounded-lg">📋 Lista de Tarefas</div>
                      <div className="bg-white p-3 rounded-lg">✍️ Rascunho</div>
                    </div>
                  </div>
                </div>
              )}

              {passo === 5 && (
                <div className="space-y-4 mb-6">
                  <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
                    <div className="font-bold text-green-900 mb-2">🎉 Parabéns!</div>
                    <p className="text-green-800 text-sm">Você pode voltar e editar o documento sempre que quiser. Ele ficará salvo na lista de Documents!</p>
                  </div>
                </div>
              )}

              {/* Botões de Navegação */}
              <div className="flex gap-4">
                {passo > 1 && (
                  <button
                    onClick={() => setPasso(passo - 1)}
                    className="px-6 py-3 bg-gray-600 text-white rounded-xl hover:bg-gray-700 font-bold transition-all"
                  >
                    ← Anterior
                  </button>
                )}
                
                {passo < 5 ? (
                  <button
                    onClick={() => setPasso(passo + 1)}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 font-bold transition-all shadow-lg"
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Missão Cumprida!</h2>
            <p className="text-xl text-gray-700 mb-8">Você aprendeu a criar e salvar documentos!</p>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl mb-6">
              <div className="font-bold text-gray-900 mb-2">🎯 O que você domina agora:</div>
              <div className="grid grid-cols-2 gap-3 text-sm text-left">
                <div className="flex items-center gap-2">✓ Criar documentos</div>
                <div className="flex items-center gap-2">✓ Dar nomes aos arquivos</div>
                <div className="flex items-center gap-2">✓ Escrever conteúdo</div>
                <div className="flex items-center gap-2">✓ Salvar informações</div>
              </div>
            </div>
            <button
              onClick={() => { setPasso(1); setConcluido(false); }}
              className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-bold"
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
export const name = "📝 Tarefa 1: Meu Primeiro Documento";
export const description = "Aprenda a criar e salvar documentos - Passo a passo visual";
export const icon = "📝";