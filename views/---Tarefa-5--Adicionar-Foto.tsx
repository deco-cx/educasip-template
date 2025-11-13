import React, { useState } from 'react';

export default function Tarefa5() {
  const [passo, setPasso] = useState(1);

  const passos = [
    {
      titulo: "Prepare sua foto",
      descricao: "Escolha uma foto profissional e de boa qualidade",
      dicas: [
        "Foto recente (máximo 6 meses)",
        "Bem iluminada, sem sombras no rosto",
        "Fundo neutro ou simples",
        "Você deve ser o foco principal"
      ],
      icone: "📸"
    },
    {
      titulo: "Encontre a foto no computador",
      descricao: "Localize o arquivo de imagem salvo",
      dicas: [
        "Geralmente em 'Meus Documentos' ou 'Downloads'",
        "Pode estar em 'Imagens' ou 'Área de Trabalho'",
        "Formatos aceitos: JPG, PNG, JPEG",
        "Tamanho recomendado: menos de 5MB"
      ],
      icone: "📁"
    },
    {
      titulo: "Faça o upload",
      descricao: "Clique no botão de upload e selecione a foto",
      dicas: [
        "Procure por 'Upload', 'Escolher arquivo' ou '📄'",
        "Clique e navegue até a pasta da foto",
        "Selecione a imagem e clique 'Abrir'",
        "Aguarde o upload completar (barra de progresso)"
      ],
      icone: "⬆️"
    },
    {
      titulo: "Confirme e salve",
      descricao: "Verifique se a foto apareceu corretamente",
      dicas: [
        "A foto deve aparecer em uma prévia",
        "Você pode recortar se necessário",
        "Clique em 'Salvar' ou 'Confirmar'",
        "Pronto! Sua foto está no perfil!"
      ],
      icone: "✅"
    }
  ];

  const passoAtual = passos[passo - 1];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-6xl">📸</span>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">Adicionar Foto</h1>
              <p className="text-gray-600">Coloque uma imagem profissional no seu perfil</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-pink-600">{passo}/4</div>
              <div className="text-sm text-gray-600">Passos</div>
            </div>
          </div>
          
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-pink-500 to-red-500 transition-all duration-500"
              style={{ width: `${(passo / 4) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-pink-600 to-red-600 text-white p-8 text-center">
            <div className="text-8xl mb-4">{passoAtual.icone}</div>
            <div className="text-pink-200 text-sm font-medium mb-2">Passo {passo}</div>
            <h2 className="text-3xl font-bold mb-3">{passoAtual.titulo}</h2>
            <p className="text-pink-100 text-lg">{passoAtual.descricao}</p>
          </div>

          <div className="p-8">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-blue-200 mb-6">
              <div className="font-bold text-blue-900 mb-4 flex items-center gap-2">
                <span className="text-2xl">📝</span>
                Lista de verificação:
              </div>
              <div className="space-y-3">
                {passoAtual.dicas.map((dica, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {idx + 1}
                    </div>
                    <p className="text-blue-800 text-sm flex-1">{dica}</p>
                  </div>
                ))}
              </div>
            </div>

            {passo === 1 && (
              <div className="space-y-4 mb-6">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-5 rounded-r-xl">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">💡</span>
                    <div>
                      <div className="font-bold text-yellow-900 mb-1">Dica de Ouro</div>
                      <p className="text-yellow-800 text-sm">Use uma foto onde você esteja sorrindo e transmitindo confiança. Isso cria conexão com quem vê!</p>
                    </div>
                  </div>
                </div>
                <div className="bg-red-50 p-5 rounded-xl border-2 border-red-200">
                  <div className="font-bold text-red-900 mb-2">⛔ Evite:</div>
                  <div className="space-y-1 text-sm text-red-800">
                    <div>• Fotos muito antigas</div>
                    <div>• Selfies casuais</div>
                    <div>• Fundos baguçados</div>
                    <div>• Imagens de baixa qualidade</div>
                  </div>
                </div>
              </div>
            )}

            {passo === 2 && (
              <div className="bg-purple-50 p-6 rounded-xl border-2 border-purple-200 mb-6">
                <div className="font-bold text-purple-900 mb-3">📂 Onde buscar no Windows:</div>
                <div className="space-y-2 text-sm">
                  <div className="bg-white p-3 rounded-lg">
                    <span className="font-mono text-purple-700">C:\Users\SeuNome\Documents</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg">
                    <span className="font-mono text-purple-700">C:\Users\SeuNome\Pictures</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg">
                    <span className="font-mono text-purple-700">C:\Users\SeuNome\Downloads</span>
                  </div>
                </div>
              </div>
            )}

            {passo === 3 && (
              <div className="bg-orange-50 p-6 rounded-xl border-2 border-orange-200 mb-6">
                <div className="font-bold text-orange-900 mb-3">🔄 Se o upload travar:</div>
                <div className="space-y-2 text-sm text-orange-800">
                  <div>✓ Verifique sua conexão com internet</div>
                  <div>✓ Tente uma foto menor (comprima se necessário)</div>
                  <div>✓ Feche outras abas do navegador</div>
                  <div>✓ Atualize a página e tente novamente</div>
                </div>
              </div>
            )}

            {passo === 4 && (
              <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200 mb-6">
                <div className="text-center">
                  <div className="text-5xl mb-3">🎉</div>
                  <div className="font-bold text-green-900 mb-2">Parabéns!</div>
                  <p className="text-green-800 text-sm">Agora seu perfil tem uma foto profissional! Você pode trocar a foto a qualquer momento repetindo o processo.</p>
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
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-600 to-red-600 text-white rounded-xl hover:from-pink-700 hover:to-red-700 font-bold transition-all shadow-lg"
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
export const name = "📸 Tarefa 5: Adicionar Foto";
export const description = "Aprenda a fazer upload de imagens no sistema";
export const icon = "📸";