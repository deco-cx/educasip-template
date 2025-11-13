import { useState, useEffect } from 'react';

export default function CentralDoAluno() {
  const [progresso, setProgresso] = useState(null);
  const [loading, setLoading] = useState(true);
  const [alunoNome, setAlunoNome] = useState('Estudante');
  const [documentoUri, setDocumentoUri] = useState(null);
  const [listaAlunos, setListaAlunos] = useState([]);
  const [alunoSelecionado, setAlunoSelecionado] = useState(null);

  useEffect(() => {
    carregarListaAlunos();
  }, []);

  useEffect(() => {
    if (alunoSelecionado) {
      carregarProgresso(alunoSelecionado);
    }
  }, [alunoSelecionado]);

  const carregarListaAlunos = async () => {
    try {
      const documentos = await callTool({
        integrationId: 'i:documents-management',
        toolName: 'DECO_RESOURCE_DOCUMENT_SEARCH',
        input: {
          query: 'Progresso'
        }
      });
      
      const lista = documentos?.structuredContent?.items || [];
      
      const alunos = lista
        .filter(doc => {
          const nome = doc?.data?.name || '';
          return nome.startsWith('Progresso -') || nome.startsWith('Progresso - ');
        })
        .map(doc => ({
          nome: doc.data.name.replace('Progresso - ', '').trim(),
          uri: doc.uri
        }));
      
      console.log('👥 Lista de alunos encontrados:', alunos);
      
      setListaAlunos(alunos);
      
      if (alunos.length > 0) {
        setAlunoSelecionado(alunos[0]);
      } else {
        setAlunoNome('Visitante');
        setProgresso({ modulo1Completo: false, modulo2Completo: false, modulo3Completo: false });
        setLoading(false);
      }
    } catch (error) {
      console.error('❌ Erro ao carregar lista de alunos:', error);
      setAlunoNome('Estudante');
      setProgresso({ modulo1Completo: false, modulo2Completo: false, modulo3Completo: false });
      setLoading(false);
    }
  };

  const carregarProgresso = async (aluno) => {
    setLoading(true);
    try {
      console.log('🔍 Lendo documento com URI:', aluno.uri);
      
      const resultado = await callTool({
        integrationId: 'i:documents-management',
        toolName: 'DECO_RESOURCE_DOCUMENT_READ',
        input: {
          uri: aluno.uri
        }
      });
      
      let content = '';
      
      if (resultado?.data) {
        content = resultado.data.content || '';
      } else if (resultado?.structuredContent?.data) {
        content = resultado.structuredContent.data.content || '';
      }
      
      setAlunoNome(aluno.nome);
      console.log('👤 Aluno selecionado:', aluno.nome);
      
      if (content) {
        const modulo1 = content.includes('[x] Módulo 1') || 
                       content.includes('[x] Modulo 1') ||
                       content.match(/\[x\]\s*M[óo]dulo\s*1/i);
        
        const modulo2 = content.includes('[x] Módulo 2') || 
                       content.includes('[x] Modulo 2') ||
                       content.match(/\[x\]\s*M[óo]dulo\s*2/i);
        
        const modulo3 = content.includes('[x] Módulo 3') || 
                       content.includes('[x] Modulo 3') ||
                       content.match(/\[x\]\s*M[óo]dulo\s*3/i);
        
        setProgresso({
          modulo1Completo: !!modulo1,
          modulo2Completo: !!modulo2,
          modulo3Completo: !!modulo3,
          nivel: content.match(/\*\*Nível:\*\* (\w+)/)?.[1] || 
                 content.match(/\*\*Nivel:\*\* (\w+)/)?.[1] || 
                 'iniciante'
        });
        
        console.log('📊 Progresso detectado:', { 
          modulo1: !!modulo1, 
          modulo2: !!modulo2, 
          modulo3: !!modulo3 
        });
      }
    } catch (error) {
      console.error('❌ Erro ao carregar progresso:', error);
      setProgresso({ modulo1Completo: false, modulo2Completo: false, modulo3Completo: false });
    } finally {
      setLoading(false);
    }
  };

  const modulos = [
    {
      numero: 1,
      titulo: 'Fundamentos de Tecnologia',
      duracao: '2 horas',
      cor: 'blue',
      disponivel: true,
      uri: 'rsc://i:documents-management/document/---M-dulo-1---Fundamentos-de-Tecnologia',
      completo: progresso?.modulo1Completo
    },
    {
      numero: 2,
      titulo: 'GitHub para Iniciantes',
      duracao: '3 horas',
      cor: 'purple',
      disponivel: progresso?.modulo1Completo || true,
      uri: 'rsc://i:documents-management/document/---M-dulo-2---GitHub-para-Iniciantes',
      completo: progresso?.modulo2Completo
    },
    {
      numero: 3,
      titulo: 'Deco.chat - Apps de IA',
      duracao: '4 horas',
      cor: 'indigo',
      disponivel: progresso?.modulo2Completo || false,
      uri: 'rsc://i:documents-management/document/---M-dulo-3---Deco-chat--Construindo-Apps-de-IA',
      completo: progresso?.modulo3Completo
    }
  ];

  const assistentes = [
    {
      id: '8c0b0a54-8dda-4f5b-b55b-68ac07e8c38a',
      nome: 'AI Learning Assistant',
      descricao: 'Especialista em IA, prompts e conceitos de programacao',
      sigla: '🧠',
      cor: 'green'
    },
    {
      id: 'e2754290-f62d-4893-bf53-ba1838e5acef',
      nome: 'GitHub Tutor',
      descricao: 'Professor de Git e GitHub com analogias e paciencia infinita',
      sigla: '🐙',
      cor: 'orange'
    },
    {
      id: 'a536ad4d-1f30-4d8d-8be1-edfa3b8958fc',
      nome: 'Deco.chat Guide',
      descricao: 'Especialista na plataforma Deco.chat para criar apps de IA',
      sigla: '🤖',
      cor: 'blue'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-xl text-gray-600">Carregando progresso...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* DROPDOWN DE SELEÇÃO DE ALUNOS */}
        {listaAlunos.length > 1 && (
          <div className="bg-white rounded-xl shadow-md p-4 mb-6 border-2 border-indigo-200">
            <div className="flex items-center gap-4">
              <span className="text-2xl">👤</span>
              <div className="flex-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Visualizar progresso de:
                </label>
                <select
                  value={alunoSelecionado?.nome || ''}
                  onChange={(e) => {
                    const aluno = listaAlunos.find(a => a.nome === e.target.value);
                    setAlunoSelecionado(aluno);
                  }}
                  className="w-full md:w-96 px-4 py-2 border-2 border-indigo-300 rounded-lg bg-white text-gray-800 font-semibold hover:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                >
                  {listaAlunos.map((aluno) => (
                    <option key={aluno.uri} value={aluno.nome}>
                      {aluno.nome}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">📚 Central do Aluno</h1>
          <p className="text-2xl text-indigo-600 font-semibold mb-2">Bem-vindo, {alunoNome}! 👋</p>
          <p className="text-lg text-gray-600">Seu hub de aprendizado - Modulos, Assistentes e Progresso</p>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">📖 Modulos do Curso</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {modulos.map((modulo) => (
              <div
                key={modulo.numero}
                className={`bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border-2 ${!modulo.disponivel ? 'opacity-60 border-gray-300' : modulo.completo ? 'border-green-400' : 'border-blue-300'}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="text-5xl font-bold text-gray-400">{modulo.numero}</div>
                  {modulo.completo && <div className="text-3xl">✅</div>}
                  {!modulo.completo && modulo.disponivel && <div className="text-3xl">📘</div>}
                  {!modulo.disponivel && <div className="text-3xl">🔒</div>}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Modulo {modulo.numero}</h3>
                <p className="text-gray-600 mb-4">{modulo.titulo}</p>
                <div className="flex flex-col gap-2 mb-4">
                  <span className="text-sm text-gray-500">⏱️ Duracao: {modulo.duracao}</span>
                  {modulo.completo ? (
                    <span className="text-sm text-green-600 font-semibold flex items-center gap-2">
                      <span>✓</span> Completo
                    </span>
                  ) : modulo.disponivel ? (
                    <span className="text-sm text-blue-600 font-semibold">✨ Disponivel</span>
                  ) : (
                    <span className="text-sm text-yellow-600 font-semibold flex items-center gap-2">
                      <span>🔒</span> Bloqueado
                    </span>
                  )}
                </div>
                {modulo.disponivel ? (
                  <a
                    href={modulo.uri}
                    target="_top"
                    className={`block w-full py-3 rounded-lg font-semibold text-center transition-colors ${
                      modulo.completo
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {modulo.completo ? '📖 Revisar Modulo' : '🚀 Acessar Modulo'}
                  </a>
                ) : (
                  <button
                    disabled
                    className="w-full py-3 rounded-lg font-semibold bg-gray-300 text-gray-500 cursor-not-allowed"
                  >
                    🔒 Bloqueado
                  </button>
                )}
                {!modulo.disponivel && (
                  <p className="text-xs text-gray-500 mt-2 text-center">
                    Complete o modulo anterior para desbloquear
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">🤖 Assistentes de IA Disponiveis</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {assistentes.map((assistente) => (
              <div
                key={assistente.id}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border-2 border-indigo-200 hover:border-indigo-400"
              >
                <div className="text-5xl mb-4">{assistente.sigla}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{assistente.nome}</h3>
                <p className="text-sm text-gray-600 mb-4">{assistente.descricao}</p>
                <a
                  href={'rsc://a:' + assistente.id}
                  target="_top"
                  className="block w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors text-center"
                >
                  💬 Conversar Agora
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">📊 Acompanhamento</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-yellow-50 to-amber-100 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border-2 border-yellow-300">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Meu Progresso</h3>
              <p className="text-gray-600 mb-4">Acompanhe suas conquistas, pontos e ranking</p>
              <a
                href="rsc://i:views-management/view/---Dashboard-Gamifica--o"
                target="_top"
                className="block w-full bg-yellow-600 text-white py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors text-center"
              >
                📈 Ver Progresso
              </a>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-rose-100 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border-2 border-pink-300">
              <div className="text-5xl mb-4">✏️</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Exercicios Praticos</h3>
              <p className="text-gray-600 mb-4">Desafios e atividades hands-on para fixar o aprendizado</p>
              <a
                href="rsc://i:documents-management/document/---Guia-de-Exerc-cios-Pr-ticos"
                target="_top"
                className="block w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 transition-colors text-center"
              >
                📝 Ver Exercicios
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">💡 Dicas de Navegacao</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📄</span>
              <div>
                <p className="font-semibold">Documentos (Modulos)</p>
                <p className="text-sm text-gray-600">Clique nos botoes para acessar o conteudo</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">🤖</span>
              <div>
                <p className="font-semibold">Assistentes de IA</p>
                <p className="text-sm text-gray-600">Converse em tempo real para tirar duvidas</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <p className="font-semibold">Dashboards</p>
                <p className="text-sm text-gray-600">Acompanhe seu progresso visual</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">❓</span>
              <div>
                <p className="font-semibold">Precisa de Ajuda?</p>
                <p className="text-sm text-gray-600">Os assistentes estao sempre disponiveis!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Metadata exports
export const name = "📚 Central do Aluno";
export const description = "Dashboard principal para navegação do curso com acesso a módulos, assistentes e progresso";