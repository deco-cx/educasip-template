// Step execution functions

// Step: Validar Entrada
export const step_0_execute = (function(input) {
  var nome = input.nome || 'Aluno Teste';
  var email = input.email || 'teste@example.com';
  var nivel = input.nivel || 'iniciante';
  var interesses = input.interesses || [];
  
  return {
    nome: nome,
    email: email,
    nivel: nivel,
    interesses: interesses
  };
});

// Step: Processar Dados
export const step_1_execute = (function(input) {
  var nome = input.nome;
  var email = input.email;
  var nivel = input.nivel;
  var interesses = input.interesses;
  
  var modulos = [];
  if (nivel === 'iniciante') {
    modulos = ['Modulo 1: Fundamentos', 'Modulo 2: GitHub'];
  } else if (nivel === 'intermediario') {
    modulos = ['Modulo 2: GitHub', 'Modulo 3: Deco.chat'];
  } else {
    modulos = ['Modulo 3: Deco.chat', 'Modulo 4: IA Avancada'];
  }
  
  var modulosTexto = '';
  for (var i = 0; i < modulos.length; i++) {
    modulosTexto = modulosTexto + '- [ ] ' + modulos[i] + '\n';
  }
  
  var interessesTexto = '';
  if (interesses.length > 0) {
    for (var i = 0; i < interesses.length; i++) {
      interessesTexto = interessesTexto + '- ' + interesses[i] + '\n';
    }
  } else {
    interessesTexto = '- _Nenhum interesse registrado_\n';
  }
  
  var agora = new Date();
  var data = agora.toISOString().split('T')[0];
  
  var conteudo = '# Progresso de ' + nome + '\n\n' +
    '## Status Geral\n' +
    '- **Nivel:** ' + nivel + '\n' +
    '- **Data de Inicio:** ' + data + '\n' +
    '- **Email:** ' + email + '\n\n' +
    '## Modulos Recomendados\n' +
    modulosTexto + '\n' +
    '## Areas de Interesse\n' +
    interessesTexto + '\n' +
    '## Anotacoes\n' +
    '_Adicione suas anotacoes aqui..._\n\n' +
    '## Conquistas\n' +
    '- Cadastro completo!\n' +
    '- Perfil configurado!\n\n' +
    '## Proximos Passos\n' +
    '1. Revisar os modulos recomendados\n' +
    '2. Iniciar pelo primeiro modulo\n' +
    '3. Interagir com os assistentes de IA disponiveis\n\n';
  
  var mensagem = 'Bem-vindo(a), ' + nome + '! Seu perfil foi processado com sucesso!';
  
  return {
    status: 'sucesso',
    aluno: {
      nome: nome,
      email: email,
      nivel: nivel,
      interesses: interesses,
      modulosRecomendados: modulos
    },
    documento: {
      name: 'Progresso - ' + nome,
      description: 'Documento de progresso do aluno ' + nome,
      content: conteudo,
      tags: ['progresso', 'aluno', nivel]
    },
    mensagem: mensagem
  };
});

// Metadata exports
export const name = "onboarding-aluno";
export const description = "Processa dados de onboarding e prepara documento de progresso";
export const stepsMetadata = [
  {
    "def": {
      "name": "Validar Entrada",
      "description": "Valida e extrai dados do input",
      "inputSchema": {
        "nome": {
          "type": "string"
        },
        "email": {
          "type": "string"
        },
        "nivel": {
          "type": "string"
        },
        "interesses": {
          "type": "array"
        }
      },
      "outputSchema": {
        "nome": {
          "type": "string"
        },
        "email": {
          "type": "string"
        },
        "nivel": {
          "type": "string"
        },
        "interesses": {
          "type": "array"
        }
      }
    }
  },
  {
    "def": {
      "name": "Processar Dados",
      "description": "Processa e prepara documento",
      "inputSchema": {
        "nome": {
          "type": "string"
        },
        "email": {
          "type": "string"
        },
        "nivel": {
          "type": "string"
        },
        "interesses": {
          "type": "array"
        }
      },
      "outputSchema": {
        "status": {
          "type": "string"
        },
        "aluno": {
          "type": "object"
        },
        "documento": {
          "type": "object"
        },
        "mensagem": {
          "type": "string"
        }
      }
    }
  }
];