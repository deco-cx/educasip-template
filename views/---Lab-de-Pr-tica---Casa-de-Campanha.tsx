import React, { useState } from 'react';

// Componente do Copiloto
function Copiloto({ tarefaAtual, pergunta, setPergunta }) {
  const [conversa, setConversa] = useState([
    {
      role: 'assistant',
      content: '👋 Olá! Sou seu copiloto. Estou aqui para te ajudar com as tarefas. Pode me fazer perguntas sobre React, Tailwind ou qualquer dúvida que tiver!'
    }
  ]);
  const [carregando, setCarregando] = useState(false);

  const dicas = {
    1: [
      '💡 Use flex items-center para alinhar verticalmente',
      '💡 rounded-full deixa a imagem redonda',
      '💡 text-xl é maior que text-sm',
      '💡 text-gray-600 é mais claro que text-gray-900'
    ],
    2: [
      '💡 useState retorna [valor, setValor]',
      '💡 Use {!isEditing ? ... : ...} para alternar',
      '💡 onClick recebe uma função',
      '💡 defaultValue mostra o valor inicial'
    ],
    3: [
      '💡 .map() percorre o array',
      '💡 Cada item precisa de uma key única',
      '💡 Props são passadas como atributos',
      '💡 Use template strings para classes dinâmicas'
    ],
    4: [
      '💡 value + onChange = input controlado',
      '💡 e.preventDefault() evita reload',
      '💡 Use if (!valor) return; para validar',
      '💡 setTimeout(() => {}, 2000) espera 2s'
    ]
  };

  const enviarPergunta = async () => {
    if (!pergunta.trim()) return;

    const novaMensagem = { role: 'user', content: pergunta };
    setConversa([...conversa, novaMensagem]);
    setPergunta('');
    setCarregando(true);

    // Simula resposta do copiloto
    setTimeout(() => {
      let resposta = '';
      
      const p = pergunta.toLowerCase();
      
      if (p.includes('usestate') || p.includes('estado')) {
        resposta = '🎯 **useState** é um Hook do React que permite adicionar estado a componentes funcionais.\n\nExemplo:\n```jsx\nconst [valor, setValor] = useState(\'inicial\');\n// valor = estado atual\n// setValor = função para atualizar\n```\n\nUse setValor() para mudar o estado. O componente será re-renderizado automaticamente!';
      } else if (p.includes('map') || p.includes('array')) {
        resposta = '🎯 **.map()** percorre um array e retorna um novo array transformado.\n\nNo React:\n```jsx\n{items.map((item) => (\n  <div key={item.id}>\n    {item.nome}\n  </div>\n))}\n```\n\n⚠️ Não esqueça da **key** única em cada item!';
      } else if (p.includes('tailwind') || p.includes('css')) {
        resposta = '🎯 **Tailwind CSS** usa classes utilitárias.\n\n**Exemplos:**\n- `p-4` = padding\n- `bg-blue-500` = fundo azul\n- `text-xl` = texto grande\n- `rounded-lg` = bordas arredondadas\n- `shadow-lg` = sombra\n\nCombine classes: `"p-4 bg-white rounded-lg shadow-lg"`';
      } else if (p.includes('validar') || p.includes('validação')) {
        resposta = '🎯 **Validação** básica em React:\n\n```jsx\nconst handleSubmit = (e) => {\n  e.preventDefault();\n  \n  if (!campo1 || !campo2) {\n    setErro(\'Preencha todos os campos\');\n    return;  // Para aqui!\n  }\n  \n  // Se passou, continua...\n  console.log(\'Válido!\');\n};\n```';
      } else if (p.includes('props') || p.includes('propriedade')) {
        resposta = '🎯 **Props** são dados passados entre componentes.\n\n```jsx\n// Componente Filho\nfunction Card({ titulo, descricao }) {\n  return <div>{titulo}</div>;\n}\n\n// Componente Pai\n<Card titulo="Teste" descricao="Descrição" />\n```\n\nProps fluem de pai → filho (one-way data flow)!';
      } else if (p.includes('erro') || p.includes('bug')) {
        resposta = '🐛 **Dicas de Debug:**\n\n1. Confira o console (F12)\n2. Verifique imports\n3. Veja se as chaves estão fechadas\n4. Teste com console.log()\n5. Leia a mensagem de erro com calma\n\nQual erro específico você está tendo?';
      } else {
        resposta = `Entendi sua dúvida sobre "${pergunta}".\n\n${dicas[tarefaAtual] ? dicas[tarefaAtual].join('\n') : ''}\n\nPrecisa de ajuda mais específica? Tente perguntar sobre useState, map, Tailwind CSS, validação ou props!`;
      }

      setConversa(prev => [...prev, { role: 'assistant', content: resposta }]);
      setCarregando(false);
    }, 800);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <h3 className="font-bold text-lg">🤖 Copiloto Educasip</h3>
        <p className="text-sm opacity-90">Tire suas dúvidas sobre a Tarefa {tarefaAtual}</p>
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {conversa.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                msg.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-800'
              }`}
            >
              <div className="whitespace-pre-wrap text-sm">
                {msg.content.split('```').map((part, i) => {
                  if (i % 2 === 1) {
                    return (
                      <pre key={i} className="bg-gray-800 text-green-400 p-2 rounded text-xs overflow-x-auto my-2">
                        <code>{part}</code>
                      </pre>
                    );
                  }
                  return <span key={i}>{part}</span>;
                })}
              </div>
            </div>
          </div>
        ))}
        
        {carregando && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={pergunta}
            onChange={(e) => setPergunta(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && enviarPergunta()}
            placeholder="Faça uma pergunta..."
            className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={enviarPergunta}
            disabled={!pergunta.trim()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Enviar
          </button>
        </div>
        
        {/* Perguntas Sugeridas */}
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            onClick={() => setPergunta('Como usar useState?')}
            className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded hover:bg-blue-100"
          >
            useState
          </button>
          <button
            onClick={() => setPergunta('Como funciona o map?')}
            className="text-xs px-2 py-1 bg-purple-50 text-purple-700 rounded hover:bg-purple-100"
          >
            .map()
          </button>
          <button
            onClick={() => setPergunta('Classes do Tailwind')}
            className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded hover:bg-green-100"
          >
            Tailwind
          </button>
        </div>
      </div>
    </div>
  );
}

// Componente Principal
export default function LabDePratica() {
  const [tarefaSelecionada, setTarefaSelecionada] = useState(1);
  const [mostrarCopiloto, setMostrarCopiloto] = useState(true);
  const [pergunta, setPergunta] = useState('');

  const tarefas = [
    {
      id: 1,
      nome: 'Card de Perfil',
      dificuldade: 1,
      tempo: '30-45 min',
      descricao: 'Criar um card visual com informações do candidato',
      codigoInicial: `export default function PerfilCandidato() {
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      {/* Seu código aqui! */}
      
      {/* Dica: Use flex items-center gap-4 */}
      {/* Dica: Foto com w-20 h-20 rounded-full */}
      
    </div>
  );
}`,
      requisitos: [
        'Card centralizado',
        'Foto redonda (80x80px)',
        'Nome em negrito',
        'Cargo e partido em cinza',
        'Sombra no card'
      ]
    },
    {
      id: 2,
      nome: 'Botão de Editar',
      dificuldade: 2,
      tempo: '30-45 min',
      descricao: 'Adicionar interatividade com useState',
      codigoInicial: `import { useState } from 'react';

export default function PerfilCandidato() {
  const [isEditing, setIsEditing] = useState(false);
  
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      {/* TODO: Renderização condicional */}
      {!isEditing ? (
        <div>
          {/* Card aqui */}
          <button onClick={() => setIsEditing(true)}>
            Editar
          </button>
        </div>
      ) : (
        <div>
          {/* Formulário aqui */}
        </div>
      )}
    </div>
  );
}`,
      requisitos: [
        'Botão "Editar Perfil"',
        'Troca para formulário ao clicar',
        'Botão "Cancelar" volta ao card',
        'Inputs mostram valores atuais'
      ]
    },
    {
      id: 3,
      nome: 'Lista de Notificações',
      dificuldade: 3,
      tempo: '45-60 min',
      descricao: 'Trabalhar com arrays e componentização',
      codigoInicial: `function ItemNotificacao({ tipo, mensagem, tempo }) {
  const cores = {
    info: "bg-blue-50 border-blue-200",
    success: "bg-green-50 border-green-200"
  };
  
  return (
    <div className={\`p-3 border-l-4 rounded mb-2 \${cores[tipo]}\`}>
      <p className="text-sm">{mensagem}</p>
      <span className="text-xs text-gray-500">{tempo}</span>
    </div>
  );
}

export default function ListaNotificacoes() {
  const notificacoes = [
    { id: 1, tipo: "success", mensagem: "Aprovado!", tempo: "há 30 min" },
    { id: 2, tipo: "info", mensagem: "Nova reunião", tempo: "há 1h" }
  ];
  
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4">🔔 Notificações</h2>
      
      {/* TODO: Use .map() aqui */}
      
    </div>
  );
}`,
      requisitos: [
        'Usar .map() para renderizar',
        'Cada item com key única',
        'Cores diferentes por tipo',
        'Badge com contador'
      ]
    },
    {
      id: 4,
      nome: 'Formulário de Solicitação',
      dificuldade: 3,
      tempo: '45-60 min',
      descricao: 'Criar formulário validado com feedback',
      codigoInicial: `import { useState } from 'react';

export default function FormularioSolicitacao() {
  const [tipo, setTipo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [erro, setErro] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // TODO: Validação
    if (!tipo || !descricao) {
      setErro('Preencha todos os campos');
      return;
    }
    
    // TODO: Sucesso
    console.log({ tipo, descricao });
  };
  
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">📝 Nova Solicitação</h2>
      
      {/* TODO: Mensagens de erro/sucesso */}
      
      <form onSubmit={handleSubmit}>
        {/* TODO: Campos do formulário */}
      </form>
    </div>
  );
}`,
      requisitos: [
        'Select e textarea controlados',
        'Validação de campos vazios',
        'Mensagens de erro/sucesso',
        'Contador de caracteres'
      ]
    }
  ];

  const tarefa = tarefas[tarefaSelecionada - 1];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">🎓 Lab de Prática</h1>
              <p className="text-sm text-gray-600">Casa de Campanha - Educasip</p>
            </div>
            <button
              onClick={() => setMostrarCopiloto(!mostrarCopiloto)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <span>🤖</span>
              {mostrarCopiloto ? 'Ocultar' : 'Mostrar'} Copiloto
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar - Tarefas */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-4 sticky top-6">
              <h2 className="font-bold text-lg mb-4">📚 Tarefas</h2>
              <div className="space-y-2">
                {tarefas.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTarefaSelecionada(t.id)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      tarefaSelecionada === t.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-800'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-medium">Tarefa {t.id}</div>
                        <div className="text-sm opacity-90">{t.nome}</div>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-xs">
                            {i < t.dificuldade ? '⭐' : '☆'}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-xs mt-1 opacity-75">{t.tempo}</div>
                  </button>
                ))}
              </div>

              {/* Progresso */}
              <div className="mt-6 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="text-sm font-medium text-green-800">Seu Progresso</div>
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-green-700 mb-1">
                    <span>Tarefa {tarefaSelecionada} de 4</span>
                    <span>{(tarefaSelecionada / 4 * 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-green-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${(tarefaSelecionada / 4) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className={mostrarCopiloto ? 'lg:col-span-1' : 'lg:col-span-2'}>
            <div className="bg-white rounded-lg shadow-sm">
              {/* Tarefa Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Tarefa {tarefa.id}: {tarefa.nome}
                    </h2>
                    <p className="text-gray-600 mt-1">{tarefa.descricao}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-lg">
                        {i < tarefa.dificuldade ? '⭐' : '☆'}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                  <span>⏱️ {tarefa.tempo}</span>
                  <span>📖 Nível {tarefa.dificuldade === 1 ? 'Iniciante' : tarefa.dificuldade === 2 ? 'Básico' : 'Intermediário'}</span>
                </div>
              </div>

              {/* Código Inicial */}
              <div className="p-6">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg">💻 Código Inicial</h3>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(tarefa.codigoInicial);
                        alert('✅ Código copiado!');
                      }}
                      className="text-sm px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded"
                    >
                      📋 Copiar
                    </button>
                  </div>
                  <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{tarefa.codigoInicial}</code>
                  </pre>
                </div>

                {/* Requisitos */}
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-2">✅ Requisitos</h3>
                  <ul className="space-y-2">
                    {tarefa.requisitos.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-blue-600 mt-0.5">▸</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dicas Rápidas */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-bold text-yellow-900 mb-2">💡 Dicas Rápidas</h3>
                  <ul className="text-sm text-yellow-800 space-y-1">
                    {tarefa.id === 1 && (
                      <>
                        <li>• Use <code className="bg-yellow-100 px-1 rounded">flex items-center</code> para alinhar</li>
                        <li>• <code className="bg-yellow-100 px-1 rounded">rounded-full</code> deixa a imagem redonda</li>
                        <li>• <code className="bg-yellow-100 px-1 rounded">text-xl font-bold</code> destaca o nome</li>
                      </>
                    )}
                    {tarefa.id === 2 && (
                      <>
                        <li>• <code className="bg-yellow-100 px-1 rounded">useState(false)</code> inicia com false</li>
                        <li>• Use <code className="bg-yellow-100 px-1 rounded">{'!isEditing ? ... : ...'}</code> para alternar</li>
                        <li>• <code className="bg-yellow-100 px-1 rounded">onClick={'{() => setIsEditing(true)}'}</code></li>
                      </>
                    )}
                    {tarefa.id === 3 && (
                      <>
                        <li>• <code className="bg-yellow-100 px-1 rounded">{'array.map((item) => ...)'}</code> percorre o array</li>
                        <li>• Não esqueça <code className="bg-yellow-100 px-1 rounded">key={'{item.id}'}</code></li>
                        <li>• Props são passadas como <code className="bg-yellow-100 px-1 rounded">tipo={'{notif.tipo}'}</code></li>
                      </>
                    )}
                    {tarefa.id === 4 && (
                      <>
                        <li>• <code className="bg-yellow-100 px-1 rounded">value + onChange</code> = input controlado</li>
                        <li>• <code className="bg-yellow-100 px-1 rounded">e.preventDefault()</code> evita reload</li>
                        <li>• Use <code className="bg-yellow-100 px-1 rounded">if (!valor) return;</code> para validar</li>
                      </>
                    )}
                  </ul>
                </div>

                {/* Botões de Ação */}
                <div className="mt-6 flex gap-3">
                  <a
                    href={`rsc://i:documents-management/document/Tarefa-${tarefa.id}---${tarefa.nome.replace(/\s+/g, '-')}`}
                    className="flex-1 px-4 py-3 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 font-medium"
                  >
                    📖 Ver Documento Completo
                  </a>
                  {tarefaSelecionada < 4 && (
                    <button
                      onClick={() => setTarefaSelecionada(tarefaSelecionada + 1)}
                      className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                    >
                      Próxima →
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Copiloto */}
          {mostrarCopiloto && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden sticky top-6" style={{ height: 'calc(100vh - 10rem)' }}>
                <Copiloto
                  tarefaAtual={tarefaSelecionada}
                  pergunta={pergunta}
                  setPergunta={setPergunta}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Metadata exports
export const name = "🎓 Lab de Prática - Casa de Campanha";
export const description = "Ambiente interativo para alunos praticarem as 4 tarefas iniciais com copiloto integrado";
export const icon = "🎓";