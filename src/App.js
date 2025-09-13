import React, { useState } from 'react';

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState('problems');
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'problems', name: 'Problemas & Soluções', icon: '⚠️' },
    { id: 'basic', name: 'Comandos Básicos', icon: '📋' },
    { id: 'advanced', name: 'Comandos Avançados', icon: '⚙️' },
    { id: 'registry', name: 'Registro do Windows', icon: '🪟' }
  ];

  const problems = [
    {
      title: "Computador lento e travando",
      description: "Sistema está lento, programas demoram para abrir e o PC travou várias vezes",
      solutionSteps: [
        {
          command: "tasklist",
          explanation: "Verifique quais processos estão consumindo muita CPU ou memória",
          expectedOutput: "Lista de todos os processos em execução com uso de recursos"
        },
        {
          command: "taskkill /IM chrome.exe /F",
          explanation: "Encerre processos inúteis (ex: Chrome com muitas abas)",
          expectedOutput: "Mensagem confirmando que o processo foi encerrado"
        },
        {
          command: "sfc /scannow",
          explanation: "Verifique e corrija arquivos do sistema corrompidos",
          expectedOutput: "Inicia varredura - pode levar 15-30 minutos"
        },
        {
          command: "chkdsk C: /f /r",
          explanation: "Verifique e conserte erros no disco rígido",
          expectedOutput: "Agenda verificação na próxima reinicialização"
        },
        {
          command: "cleanmgr",
          explanation: "Limpe arquivos temporários e de sistema",
          expectedOutput: "Abre a ferramenta de limpeza de disco"
        },
        {
          command: "defrag C: /u /v",
          explanation: "Desfragmente o disco (apenas para HDD, não SSD)",
          expectedOutput: "Mostra progresso da desfragmentação"
        }
      ],
      tips: [
        "Reinicie o computador após executar sfc e chkdsk",
        "Evite ter muitos programas iniciando automaticamente",
        "Considere atualizar para um SSD se ainda usar HD mecânico"
      ]
    },
    {
      title: "Internet não funciona",
      description: "Conexão de rede ausente ou limitada, não consigo acessar sites",
      solutionSteps: [
        {
          command: "ipconfig",
          explanation: "Verifique seu endereço IP e configuração de rede",
          expectedOutput: "Mostra informações de IP, gateway e DNS"
        },
        {
          command: "ipconfig /release",
          explanation: "Libera o endereço IP atual",
          expectedOutput: "Confirmação de liberação do IP"
        },
        {
          command: "ipconfig /renew",
          explanation: "Solicita um novo endereço IP ao servidor DHCP",
          expectedOutput: "Novo endereço IP atribuído com sucesso"
        },
        {
          command: "ping 8.8.8.8",
          explanation: "Teste conexão com um servidor externo (Google DNS)",
          expectedOutput: "Respostas rápidas indicam conectividade básica"
        },
        {
          command: "ping google.com",
          explanation: "Teste resolução de nome DNS",
          expectedOutput: "Se falhar, há problema com DNS"
        },
        {
          command: "nslookup google.com",
          explanation: "Verifique se o DNS está resolvendo nomes corretamente",
          expectedOutput: "Endereço IP correspondente ao domínio"
        },
        {
          command: "netsh int ip reset",
          explanation: "Redefine a pilha TCP/IP para configurações padrão",
          expectedOutput: "Sucesso na redefinição - reinicie o computador"
        }
      ],
      tips: [
        "Tente reiniciar o roteador/modem",
        "Verifique se o cabo de rede está bem conectado",
        "Desative temporariamente antivírus para teste"
      ]
    },
    {
      title: "Windows não inicializa corretamente",
      description: "Computador fica preso na tela preta, tela azul ou reinicia automaticamente",
      solutionSteps: [
        {
          command: "bcdedit",
          explanation: "Verifique configurações de inicialização do sistema",
          expectedOutput: "Lista de entradas de boot e configurações"
        },
        {
          command: "sfc /scannow",
          explanation: "Corrija arquivos do sistema corrompidos",
          expectedOutput: "Varredura completa e reparo de arquivos"
        },
        {
          command: "DISM /Online /Cleanup-Image /RestoreHealth",
          explanation: "Repare a imagem do Windows usando fontes online",
          expectedOutput: "Operação de reparo concluída com sucesso"
        },
        {
          command: "chkdsk C: /f /r",
          explanation: "Verifique e corrija erros no disco de sistema",
          expectedOutput: "Agenda verificação na próxima reinicialização"
        },
        {
          command: "bootrec /fixmbr",
          explanation: "Repara o MBR (Master Boot Record)",
          expectedOutput: "MBR gravado com sucesso"
        },
        {
          command: "bootrec /fixboot",
          explanation: "Grava um novo setor de boot no volume do sistema",
          expectedOutput: "O comando foi executado com sucesso"
        },
        {
          command: "bootrec /rebuildbcd",
          explanation: "Reconstrói o arquivo BCD (Boot Configuration Data)",
          expectedOutput: "Encontrou instalações do Windows - adicione-as?"
        }
      ],
      tips: [
        "Execute esses comandos no modo de recuperação do Windows",
        "Use um pendrive de instalação do Windows para acessar o prompt de comando",
        "Faça backup de dados importantes antes de tentar reparos mais agressivos"
      ]
    },
    {
      title: "Aplicativos não abrem ou crasham",
      description: "Programas como Word, Excel ou aplicativos da Microsoft não iniciam",
      solutionSteps: [
        {
          command: "sfc /scannow",
          explanation: "Verifique integridade dos arquivos do sistema",
          expectedOutput: "Relatório de arquivos corrompidos e reparados"
        },
        {
          command: "DISM /Online /Cleanup-Image /RestoreHealth",
          explanation: "Corrija a imagem do sistema operacional",
          expectedOutput: "Processo de reparo concluído com sucesso"
        },
        {
          command: "Get-AppxPackage *windowsstore* | Remove-AppxPackage",
          explanation: "Remova pacotes de aplicativos corrompidos (PowerShell)",
          expectedOutput: "Pacote removido com sucesso"
        },
        {
          command: "Get-AppxPackage *windowsstore* | Foreach {Add-AppxPackage -DisableDevelopmentMode -Register \"$($_.InstallLocation)\AppXManifest.xml\"}",
          explanation: "Registre novamente o Windows Store",
          expectedOutput: "Aplicativo registrado com sucesso"
        },
        {
          command: "reg delete \"HKCU\Software\Microsoft\Windows\CurrentVersion\AppHost\" /f",
          explanation: "Limpe entradas de registro corrompidas relacionadas a aplicativos",
          expectedOutput: "Chave excluída com sucesso"
        },
        {
          command: "net stop wuauserv",
          explanation: "Para o serviço de atualizações do Windows",
          expectedOutput: "Serviço Windows Update foi interrompido"
        },
        {
          command: "net start wuauserv",
          explanation: "Reinicie o serviço de atualizações",
          expectedOutput: "Serviço Windows Update foi iniciado"
        }
      ],
      tips: [
        "Execute como administrador sempre que possível",
        "Atualize o Windows regularmente",
        "Verifique se há espaço suficiente no disco do sistema"
      ]
    },
    {
      title: "Erro de permissão de acesso",
      description: "Você não tem permissão para acessar este arquivo ou pasta",
      solutionSteps: [
        {
          command: "icacls \"C:\caminho\pasta\"",
          explanation: "Verifique as permissões atuais da pasta",
          expectedOutput: "Lista de usuários e permissões atribuídas"
        },
        {
          command: "takeown /f \"C:\caminho\pasta\" /r /d y",
          explanation: "Tome posse da pasta e subpastas como administrador",
          expectedOutput: "A propriedade foi alterada com sucesso"
        },
        {
          command: "icacls \"C:\caminho\pasta\" /grant administrators:F /t",
          explanation: "Dê permissão total aos administradores",
          expectedOutput: "Processado 1 arquivo(s)"
        },
        {
          command: "icacls \"C:\caminho\pasta\" /reset /t",
          explanation: "Redefina permissões para padrões do sistema",
          expectedOutput: "Permissões redefinidas com sucesso"
        },
        {
          command: "net user Administrador /active:yes",
          explanation: "Ative a conta de administrador oculta (se necessário)",
          expectedOutput: "O comando foi concluído com sucesso"
        },
        {
          command: "net localgroup administrators \"NomeDoUsuário\" /add",
          explanation: "Adicione seu usuário ao grupo de administradores",
          expectedOutput: "O comando foi concluído com sucesso"
        }
      ],
      tips: [
        "Sempre faça backup antes de modificar permissões",
        "Evite dar permissões totais a usuários normais",
        "Use a interface gráfica para ajustes finos de permissão"
      ]
    }
  ];

  const commands = {
    basic: [
      { name: 'dir', description: 'Lista arquivos e pastas no diretório atual', example: 'dir' },
      { name: 'cd', description: 'Muda o diretório atual', example: 'cd C:\Users\Nome\Documents' },
      { name: 'cls', description: 'Limpa a tela do terminal', example: 'cls' },
      { name: 'echo', description: 'Exibe mensagens ou cria arquivos', example: 'echo Hello World' },
      { name: 'type', description: 'Exibe o conteúdo de um arquivo de texto', example: 'type arquivo.txt' },
      { name: 'copy', description: 'Copia arquivos', example: 'copy arquivo1.txt arquivo2.txt' },
      { name: 'move', description: 'Move arquivos ou renomeia', example: 'move arquivo.txt nova_pasta\arquivo.txt' },
      { name: 'del', description: 'Exclui arquivos', example: 'del arquivo.txt' },
      { name: 'rd', description: 'Remove diretórios vazios', example: 'rd pasta_vazia' },
      { name: 'md', description: 'Cria um novo diretório', example: 'md nova_pasta' },
      { name: 'ren', description: 'Renomeia arquivos ou pastas', example: 'ren antigo.txt novo.txt' },
      { name: 'tree', description: 'Exibe a estrutura de pastas em formato de árvore', example: 'tree' },
      { name: 'ping', description: 'Testa conexão com um host', example: 'ping google.com' },
      { name: 'ipconfig', description: 'Mostra configurações de rede', example: 'ipconfig' },
      { name: 'netstat', description: 'Mostra conexões de rede ativas', example: 'netstat -an' },
      { name: 'tasklist', description: 'Lista processos em execução', example: 'tasklist' },
      { name: 'taskkill', description: 'Encerra um processo pelo nome ou PID', example: 'taskkill /IM notepad.exe /F' },
      { name: 'systeminfo', description: 'Exibe informações detalhadas do sistema', example: 'systeminfo' },
      { name: 'whoami', description: 'Exibe o usuário atual', example: 'whoami' },
      { name: 'date', description: 'Exibe ou define a data do sistema', example: 'date' },
      { name: 'time', description: 'Exibe ou define a hora do sistema', example: 'time' }
    ],
    advanced: [
      { name: 'sfc /scannow', description: 'Verifica e recupera arquivos do sistema corrompidos', example: 'sfc /scannow' },
      { name: 'chkdsk', description: 'Verifica e corrige erros no disco', example: 'chkdsk C: /f /r' },
      { name: 'diskpart', description: 'Gerencia partições de disco', example: 'diskpart' },
      { name: 'format', description: 'Formata um disco', example: 'format D: /fs:ntfs' },
      { name: 'defrag', description: 'Desfragmenta o disco', example: 'defrag C: /u /v' },
      { name: 'shutdown', description: 'Desliga, reinicia ou faz logoff', example: 'shutdown /s /t 0' },
      { name: 'restart', description: 'Reinicia o computador', example: 'shutdown /r /t 0' },
      { name: 'powercfg', description: 'Gerencia configurações de energia', example: 'powercfg /energy' },
      { name: 'wmic', description: 'Consulta informações do sistema via WMI', example: 'wmic os get caption' },
      { name: 'cipher', description: 'Criptografa/descriptografa arquivos', example: 'cipher /e /s:C:\dados' },
      { name: 'icacls', description: 'Gerencia permissões de arquivos/pastas', example: 'icacls C:\pasta /grant usuario:F' },
      { name: 'takeown', description: 'Toma posse de arquivos/pastas', example: 'takeown /f C:\arquivo.txt' },
      { name: 'robocopy', description: 'Copia arquivos com recursos avançados', example: 'robocopy C:\origem D:\destino /mir' },
      { name: 'xcopy', description: 'Copia arquivos e diretórios', example: 'xcopy C:\fonte D:\destino /E /H' },
      { name: 'findstr', description: 'Procura por strings em arquivos', example: 'findstr "palavra" arquivo.txt' },
      { name: 'sort', description: 'Ordena linhas de entrada', example: 'sort arquivo.txt' },
      { name: 'more', description: 'Exibe saída página por página', example: 'more arquivo.txt' },
      { name: 'comp', description: 'Compara dois arquivos', example: 'comp arquivo1.txt arquivo2.txt' },
      { name: 'fc', description: 'Compara arquivos e mostra diferenças', example: 'fc arquivo1.txt arquivo2.txt' },
      { name: 'assoc', description: 'Associa extensões de arquivo a programas', example: 'assoc .txt=txtfile' },
      { name: 'ftype', description: 'Define tipos de arquivo', example: 'ftype txtfile=%SystemRoot%\notepad.exe %1' }
    ],
    registry: [
      { name: 'reg query', description: 'Consulta chaves do registro', example: 'reg query HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Run' },
      { name: 'reg add', description: 'Adiciona uma chave ou valor ao registro', example: 'reg add "HKEY_CURRENT_USER\Software\MyApp" /v "Enabled" /t REG_DWORD /d 1 /f' },
      { name: 'reg delete', description: 'Exclui uma chave ou valor do registro', example: 'reg delete "HKEY_CURRENT_USER\Software\MyApp" /v "Enabled" /f' },
      { name: 'reg export', description: 'Exporta uma chave do registro para arquivo', example: 'reg export "HKEY_CURRENT_USER\Software\MyApp" C:\backup.reg' },
      { name: 'reg import', description: 'Importa uma chave do registro de arquivo', example: 'reg import C:\backup.reg' },
      { name: 'reg save', description: 'Salva uma chave do registro em arquivo binário', example: 'reg save "HKEY_LOCAL_MACHINE\SAM" C:\sam.sav' },
      { name: 'reg restore', description: 'Restaura uma chave do registro de arquivo binário', example: 'reg restore "HKEY_LOCAL_MACHINE\SAM" C:\sam.sav' },
      { name: 'reg load', description: 'Carrega uma hive do registro de arquivo', example: 'reg load HKU\TempUser C:\Users\Default\NTUSER.DAT' },
      { name: 'reg unload', description: 'Descarrega uma hive do registro carregada', example: 'reg unload HKU\TempUser' },
      { name: 'regedit', description: 'Abre o Editor do Registro (GUI)', example: 'regedit' },
      { name: 'gpupdate', description: 'Atualiza políticas de grupo', example: 'gpupdate /force' },
      { name: 'gpresult', description: 'Mostra resultados das políticas de grupo aplicadas', example: 'gpresult /r' },
      { name: 'msconfig', description: 'Abre a ferramenta de configuração do sistema', example: 'msconfig' },
      { name: 'services.msc', description: 'Abre gerenciador de serviços', example: 'services.msc' },
      { name: 'eventvwr.msc', description: 'Abre visualizador de eventos', example: 'eventvwr.msc' },
      { name: 'resmon', description: 'Abre Monitor de Recursos', example: 'resmon' },
      { name: 'perfmon', description: 'Abre Monitor de Desempenho', example: 'perfmon' },
      { name: 'cleanmgr', description: 'Abre Limpeza de Disco', example: 'cleanmgr' },
      { name: 'dfrgui', description: 'Abre desfragmentador de disco', example: 'dfrgui' },
      { name: 'sysdm.cpl', description: 'Abre propriedades do sistema', example: 'sysdm.cpl' },
      { name: 'control', description: 'Abre Painel de Controle', example: 'control' }
    ]
  };

  const filteredCommands = searchTerm
    ? Object.values(commands)
        .flat()
        .filter(
          (cmd) =>
            cmd.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cmd.description.toLowerCase().includes(searchTerm.toLowerCase())
        )
    : selectedCategory === 'problems'
    ? []
    : commands[selectedCategory];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 p-6 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 bg-clip-text text-transparent">
                Windows Terminal Guide
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-1">Guia prático para problemas e soluções no Windows</p>
            </div>
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span>Modo Operacional</span>
            </div>
          </div>
        </div>
      </header>

      {/* Search Bar */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="relative max-w-3xl mx-auto mb-8">
          <input
            type="text"
            placeholder="Buscar por comando, problema ou solução..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-4 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
          />
          <svg className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 ${selectedCategory === category.id
                  ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 sticky top-24 h-fit">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-4">Navegação Rápida</h3>
              
              {selectedCategory === 'problems' ? (
                <div className="space-y-2">
                  {problems.slice(0, 5).map((problem, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedProblem(problem)}
                      className={`w-full text-left p-3 rounded-lg text-sm transition-all duration-200 ${selectedProblem?.title === problem.title
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-l-4 border-blue-500'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <div className="font-medium truncate">{problem.title}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {problem.description.substring(0, 40)}...
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {Object.keys(commands).map((key) => (
                    <button
                      key={key}
                      onClick={() => setSelectedCategory(key)}
                      className={`w-full text-left p-3 rounded-lg text-sm transition-all duration-200 ${selectedCategory === key
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-l-4 border-blue-500'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <span className="mr-2">
                        {key === 'basic' && '📋'}
                        {key === 'advanced' && '⚙️'}
                        {key === 'registry' && '🪟'}
                      </span>
                      {categories.find(c => c.id === key)?.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {selectedCategory === 'problems' ? (
              selectedProblem ? (
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">{selectedProblem.title}</h2>
                    <p className="text-gray-600 dark:text-gray-300">{selectedProblem.description}</p>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center">
                      <span className="mr-2">🛠️</span>
                      Fluxo de Solução
                    </h3>
                    <div className="space-y-4">
                      {selectedProblem.solutionSteps.map((step, index) => (
                        <div key={index} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-5 border-l-4 border-blue-500">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center">
                              <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3">{index + 1}</span>
                              <code className="bg-gray-200 dark:bg-gray-600 px-3 py-1 rounded text-sm font-mono text-gray-800 dark:text-gray-200">
                                {step.command}
                              </code>
                            </div>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 mb-2">{step.explanation}</p>
                          <div className="mt-3 p-3 bg-gray-100 dark:bg-gray-700 rounded text-xs font-mono text-gray-800 dark:text-gray-200">
                            <strong>Output esperado:</strong> {step.expectedOutput}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center">
                      <span className="mr-2">💡</span>
                      Dicas Importantes
                    </h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                      {selectedProblem.tips.map((tip, index) => (
                        <li key={index}>{tip}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => setSelectedProblem(null)}
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium transition-colors duration-200 flex items-center"
                  >
                    ← Voltar para lista de problemas
                  </button>
                </div>
              ) : (
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">Problemas & Soluções</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-8">
                    Selecione um problema abaixo para ver a solução passo a passo com comandos do PowerShell e Prompt de Comando.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {problems.map((problem, index) => (
                      <div 
                        key={index} 
                        className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-md transition-shadow duration-300 cursor-pointer bg-gray-50 dark:bg-gray-750"
                        onClick={() => setSelectedProblem(problem)}
                      >
                        <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-2">{problem.title}</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">{problem.description}</p>
                        <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium">
                          Ver solução →
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <div className="flex items-center mb-6">
                  <span className="text-3xl mr-3">
                    {categories.find(c => c.id === selectedCategory)?.icon}
                  </span>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                    {categories.find(c => c.id === selectedCategory)?.name}
                  </h2>
                </div>

                {searchTerm ? (
                  <div className="mb-6">
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Resultados para: <strong>"{searchTerm}"</strong>
                    </p>
                  </div>
                ) : null}

                <div className="space-y-4">
                  {filteredCommands.length > 0 ? (
                    filteredCommands.map((cmd, index) => (
                      <div 
                        key={index} 
                        className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-5 border-l-4 border-green-500"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex-1">
                            <code className="bg-gray-200 dark:bg-gray-600 px-3 py-1 rounded text-lg font-mono text-gray-800 dark:text-gray-200 mb-2 block">
                              {cmd.name}
                            </code>
                            <p className="text-gray-700 dark:text-gray-300 mb-2">{cmd.description}</p>
                            <div className="mt-3 p-3 bg-gray-100 dark:bg-gray-700 rounded text-sm font-mono text-gray-800 dark:text-gray-200">
                              <strong>Exemplo:</strong> {cmd.example}
                            </div>
                          </div>
                          <button
                            onClick={() => navigator.clipboard.writeText(cmd.name)}
                            className="mt-3 sm:mt-0 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors duration-200 flex items-center"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
                            </svg>
                            Copiar
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                      <svg className="w-12 h-12 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      <p>Nenhum comando encontrado com "{searchTerm}"</p>
                      <p className="text-sm mt-2">Tente buscar por outro termo.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;