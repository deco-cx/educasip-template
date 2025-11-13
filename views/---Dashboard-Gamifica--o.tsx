import React, { useState, useEffect } from 'react';

export default function DashboardGamificacao() {
  const [alunos, setAlunos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedAluno, setSelectedAluno] = useState(null);
  const [debugInfo, setDebugInfo] = useState([]);

  const BADGES = {
    'primeiro-passo': { nome: '🎯 Primeiro Passo', descricao: 'Completou o cadastro', pontos: 10 },
    'iniciante': { nome: '🌱 Iniciante', descricao: 'Completou primeiro módulo', pontos: 50 },
    'estudioso': { nome: '📚 Estudioso', descricao: 'Completou 3 módulos', pontos: 100 },
    'dedicado': { nome: '💪 Dedicado', descricao: 'Completou 5 módulos', pontos: 200 },
    'mestre': { nome: '🎓 Mestre', descricao: 'Completou todos os módulos', pontos: 500 },
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const addDebug = (msg) => {
    console.log(msg);
    setDebugInfo(prev => [...prev, msg]);
  };

  const carregarDados = async () => {
    const logs = [];
    try {
      setLoading(true);
      setError(null);
      setDebugInfo([]);
      
      addDebug('🔍 Iniciando busca...');
      
      // 1. Buscar TODOS os documentos
      const searchResult = await window.callTool({
        integrationId: 'i:documents-management',
        toolName: 'DECO_RESOURCE_DOCUMENT_SEARCH',
        input: {
          filters: {}
        }
      });

      addDebug(`📦 Resposta recebida. Type: ${typeof searchResult}`);
      addDebug(`📦 Keys: ${Object.keys(searchResult || {}).join(', ')}`);
      
      // Tentar diferentes caminhos para acessar items
      let items = [];
      if (searchResult?.items) {
        items = searchResult.items;
        addDebug(`✅ Usando searchResult.items (${items.length})`);
      } else if (searchResult?.structuredContent?.items) {
        items = searchResult.structuredContent.items;
        addDebug(`✅ Usando searchResult.structuredContent.items (${items.length})`);
      } else if (Array.isArray(searchResult)) {
        items = searchResult;
        addDebug(`✅ SearchResult é array direto (${items.length})`);
      } else {
        addDebug(`❌ Não encontrei items em lugar nenhum!`);
        addDebug(`📦 Objeto completo: ${JSON.stringify(searchResult).substring(0, 200)}`);
      }

      addDebug(`📊 Total de documentos: ${items.length}`);
      
      if (items.length > 0) {
        addDebug(`📝 Primeiro doc: ${items[0]?.data?.name || 'sem nome'}`);
      }
      
      // Filtrar documentos que começam com "Progresso"
      const progressoDocs = items.filter(item => {
        const nome = item?.data?.name || item?.name || '';
        const match = nome.startsWith('Progresso');
        if (match) {
          addDebug(`✅ Match: "${nome}"`);
        }
        return match;
      });

      addDebug(`📊 Documentos de progresso: ${progressoDocs.length}`);
      
      if (progressoDocs.length === 0) {
        addDebug('⚠️ Nenhum documento de progresso encontrado!');
        setAlunos([]);
        setLoading(false);
        return;
      }

      // 2. Fazer READ de cada documento
      const alunosProcessados = [];
      
      for (const item of progressoDocs) {
        try {
          addDebug(`📖 Lendo: ${item.data?.name || item.uri}`);
          
          const doc = await window.callTool({
            integrationId: 'i:documents-management',
            toolName: 'DECO_RESOURCE_DOCUMENT_READ',
            input: {
              uri: item.uri
            }
          });

          addDebug(`  📄 Doc type: ${typeof doc}`);
          addDebug(`  📄 Doc keys: ${Object.keys(doc || {}).join(', ')}`);

          // Tentar vários caminhos para o content
          let content = '';
          if (doc?.structuredContent?.data?.content) {
            content = doc.structuredContent.data.content;
            addDebug('  ✅ Path: doc.structuredContent.data.content');
          } else if (doc?.data?.content) {
            content = doc.data.content;
            addDebug('  ✅ Path: doc.data.content');
          } else if (doc?.content) {
            content = doc.content;
            addDebug('  ✅ Path: doc.content');
          } else {
            addDebug('  ❌ Content não encontrado!');
          }

          if (typeof content !== 'string') {
            addDebug(`  ❌ Content não é string: ${typeof content}`);
            continue;
          }

          addDebug(`  ✅ Content OK: ${content.length} chars`);
          
          const nomeMatch = content.match(/# Progresso de (.+)/);
          const nivelMatch = content.match(/\*\*Nível:\*\* (\w+)/);
          const emailMatch = content.match(/\*\*Email:\*\* (.+)/);
          
          const modulosCompletados = (content.match(/- \[x\] M[óo]dulo/gi) || []).length;
          const modulosTotal = (content.match(/- \[[ x]\] M[óo]dulo/gi) || []).length;
          
          addDebug(`  📊 ${nomeMatch?.[1]}: ${modulosCompletados}/${modulosTotal} módulos`);
          
          let pontos = 10;
          pontos += modulosCompletados * 50;
          
          const badges = ['primeiro-passo'];
          if (modulosCompletados >= 1) badges.push('iniciante');
          if (modulosCompletados >= 3) badges.push('estudioso');
          if (modulosCompletados >= 5) badges.push('dedicado');
          if (modulosCompletados === modulosTotal && modulosTotal > 0) badges.push('mestre');
          
          alunosProcessados.push({
            id: item.uri,
            nome: nomeMatch ? nomeMatch[1] : 'Aluno',
            nivel: nivelMatch ? nivelMatch[1] : 'iniciante',
            email: emailMatch ? emailMatch[1] : '',
            pontos,
            badges,
            modulosCompletados,
            modulosTotal,
            progresso: modulosTotal > 0 ? Math.round((modulosCompletados / modulosTotal) * 100) : 0
          });
        } catch (err) {
          addDebug(`❌ Erro ao processar ${item.data?.name}: ${err.message}`);
        }
      }

      addDebug(`✅ Total de alunos processados: ${alunosProcessados.length}`);

      alunosProcessados.sort((a, b) => b.pontos - a.pontos);
      
      setAlunos(alunosProcessados);
      if (alunosProcessados.length > 0) {
        setSelectedAluno(alunosProcessados[0]);
      }
    } catch (err) {
      addDebug(`❌ ERRO FATAL: ${err.message}`);
      addDebug(`❌ Stack: ${err.stack}`);
      setError(err.message || 'Erro ao carregar dados');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="animate-spin text-6xl mb-4">🎮</div>
              <p className="text-lg text-gray-600">Carregando gamificação...</p>
            </div>
            <div className="bg-gray-50 rounded p-4 max-h-96 overflow-y-auto">
              <h3 className="font-bold mb-2">🔍 Debug Log:</h3>
              <div className="text-xs font-mono space-y-1">
                {debugInfo.map((log, i) => (
                  <div key={i} className="text-gray-700">{log}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl p-8">
            <h2 className="text-2xl font-bold text-red-600 mb-4">❌ Erro</h2>
            <div className="bg-red-50 border border-red-200 rounded p-4 mb-4">
              <p className="text-gray-600 text-sm font-mono">{error}</p>
            </div>
            <div className="bg-gray-50 rounded p-4 max-h-96 overflow-y-auto mb-4">
              <h3 className="font-bold mb-2">🔍 Debug Log:</h3>
              <div className="text-xs font-mono space-y-1">
                {debugInfo.map((log, i) => (
                  <div key={i} className="text-gray-700">{log}</div>
                ))}
              </div>
            </div>
            <button
              onClick={carregarDados}
              className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition"
            >
              🔄 Tentar Novamente
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (alunos.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎓</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Nenhum Aluno Encontrado</h2>
              <p className="text-gray-600 mb-6">Faça o onboarding primeiro para começar a ganhar pontos!</p>
            </div>
            <div className="bg-gray-50 rounded p-4 max-h-96 overflow-y-auto mb-6">
              <h3 className="font-bold mb-2">🔍 Debug Log:</h3>
              <div className="text-xs font-mono space-y-1">
                {debugInfo.map((log, i) => (
                  <div key={i} className="text-gray-700">{log}</div>
                ))}
              </div>
            </div>
            <button
              onClick={carregarDados}
              className="w-full bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700"
            >
              🔄 Recarregar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">🎮 Sistema de Gamificação</h1>
          <p className="text-gray-600">Acompanhe seu progresso, badges e ranking!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {selectedAluno && (
              <>
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg shadow-xl p-6 md:p-8 text-white">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1 min-w-0">
                      <h2 className="text-2xl md:text-3xl font-bold mb-2 truncate">{selectedAluno.nome}</h2>
                      <p className="opacity-90 text-sm md:text-base truncate">{selectedAluno.email}</p>
                      <p className="opacity-75 text-xs md:text-sm mt-1">Nível: {selectedAluno.nivel}</p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-3xl md:text-5xl font-bold">{selectedAluno.pontos}</div>
                      <div className="text-xs md:text-sm opacity-75">pontos</div>
                    </div>
                  </div>
                  
                  <div className="bg-white bg-opacity-20 rounded-full h-4 mb-2">
                    <div
                      className="bg-white rounded-full h-4 transition-all duration-500"
                      style={{ width: `${selectedAluno.progresso}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs md:text-sm opacity-90">
                    <span>{selectedAluno.modulosCompletados} de {selectedAluno.modulosTotal} módulos</span>
                    <span>{selectedAluno.progresso}%</span>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-xl p-4 md:p-6">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">🏆 Badges Conquistados</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {selectedAluno.badges.map(badgeId => {
                      const badge = BADGES[badgeId];
                      return (
                        <div
                          key={badgeId}
                          className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-yellow-400 rounded-lg p-3 md:p-4 text-center hover:scale-105 transition-transform"
                        >
                          <div className="text-3xl md:text-4xl mb-2">{badge.nome.split(' ')[0]}</div>
                          <div className="font-semibold text-xs md:text-sm text-gray-800">
                            {badge.nome.split(' ').slice(1).join(' ')}
                          </div>
                          <div className="text-xs text-gray-600 mt-1">{badge.descricao}</div>
                          <div className="text-xs font-bold text-yellow-700 mt-2">+{badge.pontos} pts</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-xl p-4 md:p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg md:text-xl font-bold text-gray-900">📊 Ranking</h3>
                <button
                  onClick={carregarDados}
                  className="text-xs md:text-sm text-purple-600 hover:text-purple-700 font-medium"
                >
                  🔄
                </button>
              </div>
              
              <div className="space-y-3">
                {alunos.slice(0, 10).map((aluno, index) => {
                  const isSelected = selectedAluno?.id === aluno.id;
                  const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`;
                  
                  return (
                    <div
                      key={aluno.id}
                      onClick={() => setSelectedAluno(aluno)}
                      className={`flex items-center p-3 rounded-lg cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-purple-100 border-2 border-purple-400 shadow-md'
                          : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent hover:border-gray-200'
                      }`}
                    >
                      <div className="text-xl md:text-2xl mr-3 min-w-[40px]">{medal}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm text-gray-800 truncate">{aluno.nome}</div>
                        <div className="text-xs text-gray-500">{aluno.badges.length} badges</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-sm md:text-base text-purple-600">{aluno.pontos}</div>
                        <div className="text-xs text-gray-500">pts</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Metadata exports
export const name = "🏆 Dashboard Gamificação";
export const description = "Dashboard de gamificação com pontos, badges e ranking para alunos";