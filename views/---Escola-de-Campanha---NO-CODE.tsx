import { useState } from 'react';

const tasks = [
  {
    id: 1,
    title: '📝 Meu Primeiro Documento',
    description: 'Aprenda a criar e salvar documentos de texto',
    difficulty: 'Fácil',
    time: '5 min',
    completed: false,
    viewName: '📝 Tarefa 1: Meu Primeiro Documento',
    skills: ['Criar documento', 'Escrever texto', 'Salvar alterações']
  },
  {
    id: 2,
    title: '🤖 Conversar com IA',
    description: 'Use assistentes de IA para ajudar na campanha',
    difficulty: 'Fácil',
    time: '10 min',
    completed: false,
    viewName: '🤖 Tarefa 2: Conversar com IA',
    skills: ['Escolher agent', 'Fazer perguntas', 'Usar respostas']
  },
  {
    id: 3,
    title: '📋 Preencher Formulário',
    description: 'Complete campos com informações organizadas',
    difficulty: 'Fácil',
    time: '8 min',
    completed: false,
    viewName: '📋 Tarefa 3: Preencher Formulário',
    skills: ['Ler campos', 'Preencher dados', 'Validar informações']
  },
  {
    id: 4,
    title: '✍️ Proposta com IA',
    description: 'Peça para IA escrever propostas de campanha',
    difficulty: 'Médio',
    time: '15 min',
    completed: false,
    viewName: '✍️ Tarefa 4: Proposta com IA',
    skills: ['Descrever proposta', 'Refinar texto', 'Salvar resultado']
  },
  {
    id: 5,
    title: '📸 Adicionar Foto',
    description: 'Faça upload de imagem profissional',
    difficulty: 'Fácil',
    time: '5 min',
    completed: false,
    viewName: '📸 Tarefa 5: Adicionar Foto',
    skills: ['Selecionar arquivo', 'Fazer upload', 'Visualizar resultado']
  },
  {
    id: 6,
    title: '🎯 Lista de Promessas',
    description: 'Organize propostas de forma profissional',
    difficulty: 'Médio',
    time: '20 min',
    completed: false,
    viewName: '🎯 Tarefa 6: Lista de Promessas',
    skills: ['Estruturar promessas', 'Adicionar detalhes', 'Formatar lista']
  },
  {
    id: 7,
    title: '👥 Pedir Ajuda à Equipe',
    description: 'Faça solicitações claras para sua equipe',
    difficulty: 'Médio',
    time: '10 min',
    completed: false,
    viewName: '👥 Tarefa 7: Pedir Ajuda à Equipe',
    skills: ['Definir necessidade', 'Especificar prazo', 'Comunicar claramente']
  },
  {
    id: 8,
    title: '📊 Ver Dashboard',
    description: 'Entenda números e gráficos da campanha',
    difficulty: 'Médio',
    time: '15 min',
    completed: false,
    viewName: '📊 Tarefa 8: Ver Dashboard',
    skills: ['Ler métricas', 'Interpretar gráficos', 'Tomar decisões']
  }
];

export default function EscolaDeCampanha() {
  const [selectedTask, setSelectedTask] = useState(null);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showNavigationHelp, setShowNavigationHelp] = useState(null);

  const handleTaskClick = (task) => {
    setSelectedTask(task);
  };

  const handleCompleteTask = (taskId) => {
    if (!completedTasks.includes(taskId)) {
      setCompletedTasks([...completedTasks, taskId]);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  };

  const openTaskView = (task) => {
    setShowNavigationHelp(task);
  };

  const progress = (completedTasks.length / tasks.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 border-4 border-blue-400">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                🎓 Escola de Campanha
              </h1>
              <p className="text-lg text-gray-600">
                Aprenda a usar a plataforma em <strong>8 tarefas práticas</strong>
              </p>
            </div>
            <div className="text-right">
              <div className="text-5xl font-bold text-blue-600">
                {completedTasks.length}/{tasks.length}
              </div>
              <div className="text-sm text-gray-500">Tarefas completas</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Seu Progresso</span>
              <span className="text-sm font-medium text-blue-600">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Celebration Message */}
          {showCelebration && (
            <div className="mt-4 p-4 bg-green-100 border-2 border-green-400 rounded-lg animate-bounce">
              <p className="text-center text-green-800 font-bold text-lg">
                🎉 Parabéns! Você completou mais uma tarefa! 🎉
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Tasks Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {tasks.map((task) => {
          const isCompleted = completedTasks.includes(task.id);
          return (
            <div
              key={task.id}
              className={`bg-white rounded-xl shadow-lg p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-3 ${
                isCompleted
                  ? 'border-green-400 bg-green-50'
                  : 'border-gray-200 hover:border-blue-400'
              }`}
              onClick={() => handleTaskClick(task)}
            >
              {/* Task Header */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">{task.title.split(' ')[0]}</span>
                {isCompleted && (
                  <span className="text-2xl animate-bounce">✅</span>
                )}
              </div>

              {/* Task Title */}
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {task.title.substring(task.title.indexOf(' ') + 1)}
              </h3>

              {/* Task Description */}
              <p className="text-sm text-gray-600 mb-4">{task.description}</p>

              {/* Task Meta */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`text-xs px-3 py-1 rounded-full font-medium ${
                    task.difficulty === 'Fácil'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {task.difficulty}
                </span>
                <span className="text-xs text-gray-500 flex items-center">
                  ⏱️ {task.time}
                </span>
              </div>

              {/* Skills */}
              <div className="mb-4">
                <p className="text-xs font-medium text-gray-700 mb-2">Você vai aprender:</p>
                <ul className="space-y-1">
                  {task.skills.map((skill, idx) => (
                    <li key={idx} className="text-xs text-gray-600 flex items-start">
                      <span className="mr-1">•</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openTaskView(task);
                }}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
              >
                {isCompleted ? '✅ Ver novamente' : '▶️ Começar tarefa'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Task Detail Modal */}
      {selectedTask && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50"
          onClick={() => setSelectedTask(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-gray-900">
                {selectedTask.title}
              </h2>
              <button
                onClick={() => setSelectedTask(null)}
                className="text-gray-400 hover:text-gray-600 text-3xl font-bold"
              >
                ×
              </button>
            </div>

            {/* Modal Content */}
            <div className="space-y-6">
              <p className="text-lg text-gray-700">{selectedTask.description}</p>

              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <h3 className="font-bold text-blue-900 mb-2">📚 O que você vai aprender:</h3>
                <ul className="space-y-2">
                  {selectedTask.skills.map((skill, idx) => (
                    <li key={idx} className="text-blue-800 flex items-start">
                      <span className="mr-2">✓</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <span className="text-sm text-gray-600">Dificuldade:</span>
                  <span
                    className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${
                      selectedTask.difficulty === 'Fácil'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {selectedTask.difficulty}
                  </span>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Tempo estimado:</span>
                  <span className="ml-2 font-medium text-gray-900">⏱️ {selectedTask.time}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setSelectedTask(null);
                    openTaskView(selectedTask);
                  }}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
                >
                  📖 Ver guia da tarefa
                </button>
                <button
                  onClick={() => {
                    handleCompleteTask(selectedTask.id);
                    setSelectedTask(null);
                  }}
                  disabled={completedTasks.includes(selectedTask.id)}
                  className={`flex-1 font-bold py-3 px-6 rounded-lg transition-colors duration-200 ${
                    completedTasks.includes(selectedTask.id)
                      ? 'bg-green-100 text-green-700 cursor-not-allowed'
                      : 'bg-green-500 hover:bg-green-600 text-white'
                  }`}
                >
                  {completedTasks.includes(selectedTask.id)
                    ? '✅ Concluída'
                    : '✓ Marcar como concluída'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Help Modal */}
      {showNavigationHelp && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50"
          onClick={() => setShowNavigationHelp(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">🎯</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Como acessar esta tarefa
              </h2>
              <p className="text-gray-600">
                Siga os passos abaixo para começar:
              </p>
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Abra o menu <strong>Views</strong></p>
                    <p className="text-sm text-gray-600">No menu lateral esquerdo, clique em "Views"</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Procure a tarefa:</p>
                    <div className="bg-white border-2 border-blue-300 rounded px-3 py-2 mt-2 font-mono text-sm text-blue-700">
                      {showNavigationHelp.viewName}
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3 flex-shrink-0">
                    3
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Clique para abrir</p>
                    <p className="text-sm text-gray-600">O guia interativo vai aparecer!</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 mb-6">
              <div className="flex items-start">
                <span className="text-2xl mr-3">💡</span>
                <div>
                  <p className="font-medium text-yellow-900 mb-1">Dica:</p>
                  <p className="text-sm text-yellow-800">
                    Use o campo de busca no menu Views para encontrar mais rápido!
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowNavigationHelp(null)}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              ✅ Entendi!
            </button>
          </div>
        </div>
      )}

      {/* Completion Message */}
      {completedTasks.length === tasks.length && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
            <div className="text-6xl mb-4 animate-bounce">🎓</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Parabéns! 🎉
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Você completou todas as 8 tarefas da Escola de Campanha!
              Agora você está pronto para usar a plataforma com confiança!
            </p>
            <button
              onClick={() => setCompletedTasks([])}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-200"
            >
              🔄 Reiniciar treinamento
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Metadata exports
export const name = "🎓 Escola de Campanha - NO CODE";
export const description = "Aprenda a usar a plataforma em 8 tarefas práticas - Interface educacional para iniciantes";
export const icon = "🎓";