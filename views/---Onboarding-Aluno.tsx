import React, { useState } from 'react';

export default function OnboardingAluno() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    nivel: 'iniciante',
    interesses: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Processar interesses (converter string em array)
      const interessesArray = formData.interesses
        .split(',')
        .map(i => i.trim())
        .filter(i => i.length > 0);

      // Determinar módulos recomendados baseado no nível
      let modulos = [];
      if (formData.nivel === 'iniciante') {
        modulos = ['Módulo 1: Fundamentos', 'Módulo 2: GitHub'];
      } else if (formData.nivel === 'intermediario') {
        modulos = ['Módulo 2: GitHub', 'Módulo 3: Deco.chat'];
      } else {
        modulos = ['Módulo 3: Deco.chat', 'Módulo 4: IA Avançada'];
      }

      // Criar texto dos módulos para o documento
      const modulosTexto = modulos.map(m => `- [ ] ${m}`).join('\n');

      // Criar texto dos interesses
      const interessesTexto = interessesArray.length > 0
        ? interessesArray.map(i => `- ${i}`).join('\n')
        : '- _Nenhum interesse registrado_';

      // Data atual
      const dataAtual = new Date().toISOString().split('T')[0];

      // Criar conteúdo do documento
      const conteudoDocumento = `# Progresso de ${formData.nome}

## Status Geral
- **Nível:** ${formData.nivel}
- **Data de Início:** ${dataAtual}
- **Email:** ${formData.email}

## Módulos Recomendados
${modulosTexto}

## Áreas de Interesse
${interessesTexto}

## Anotações
_Adicione suas anotações aqui..._

## Conquistas
- ✅ Cadastro completo!
- ✅ Perfil configurado!

## Próximos Passos
1. Revisar os módulos recomendados
2. Iniciar pelo primeiro módulo
3. Interagir com os assistentes de IA disponíveis
`;

      // Criar documento usando a sintaxe correta do callTool
      const docResult = await window.callTool({
        integrationId: 'i:documents-management',
        toolName: 'DECO_RESOURCE_DOCUMENT_CREATE',
        input: {
          data: {
            name: `Progresso - ${formData.nome}`,
            description: `Documento de progresso do aluno ${formData.nome}`,
            content: conteudoDocumento,
            tags: ['progresso', 'aluno', formData.nivel]
          }
        }
      });

      setResult({
        success: true,
        aluno: {
          nome: formData.nome,
          email: formData.email,
          nivel: formData.nivel,
          interesses: interessesArray,
          modulosRecomendados: modulos
        },
        documento: docResult,
        mensagem: `Bem-vindo(a), ${formData.nome}! Seu perfil foi processado com sucesso!`
      });

    } catch (err) {
      setError(err.message || 'Erro ao processar onboarding');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      nome: '',
      email: '',
      nivel: 'iniciante',
      interesses: ''
    });
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🎓 Onboarding de Aluno</h1>
          <p className="text-gray-600 mb-8">Preencha seus dados para iniciar sua jornada de aprendizado</p>

          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  required
                  value={formData.nome}
                  onChange={(e) => setFormData({...formData, nome: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Maria Silva"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="maria.silva@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nível de Conhecimento
                </label>
                <select
                  value={formData.nivel}
                  onChange={(e) => setFormData({...formData, nivel: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="iniciante">Iniciante</option>
                  <option value="intermediario">Intermediário</option>
                  <option value="avancado">Avançado</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Áreas de Interesse (separadas por vírgula)
                </label>
                <input
                  type="text"
                  value={formData.interesses}
                  onChange={(e) => setFormData({...formData, interesses: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Desenvolvimento Web, IA, GitHub"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  ❌ {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? '⏳ Processando...' : '🚀 Iniciar Onboarding'}
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-green-800 mb-2">✅ Sucesso!</h2>
                <p className="text-green-700">{result.mensagem}</p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-4">📊 Resumo do Perfil</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Nome:</strong> {result.aluno.nome}</p>
                  <p><strong>Email:</strong> {result.aluno.email}</p>
                  <p><strong>Nível:</strong> {result.aluno.nivel}</p>
                  <p><strong>Interesses:</strong> {result.aluno.interesses.join(', ') || 'Nenhum'}</p>
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-purple-900 mb-4">📚 Módulos Recomendados</h3>
                <ul className="space-y-2">
                  {result.aluno.modulosRecomendados.map((modulo, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2">▪️</span>
                      <span className="text-sm">{modulo}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">📄 Documento Criado</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Seu documento de progresso foi criado com sucesso! Acesse-o na seção de Documentos.
                </p>
                <p className="text-xs text-gray-500">
                  <strong>Nome:</strong> Progresso - {result.aluno.nome}
                </p>
              </div>

              <button
                onClick={handleReset}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                🔄 Fazer Novo Onboarding
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>💡 <strong>Dica:</strong> Após o onboarding, visite os assistentes de IA para começar a aprender!</p>
        </div>
      </div>
    </div>
  );
}

// Metadata exports
export const name = "📋 Onboarding Aluno";
export const description = "Interface de onboarding para novos alunos com processamento automático";