# VivaDia — Um dia de cada vez

Protótipo digital **navegável** para a disciplina de **Interação Humano-Computador (IHC)**. Tem como objetivo facilitar o acompanhamento da rotina de pessoas idosas em quatro áreas: medicamentos, alimentação e água, exercícios físicos e atividades cognitivas.

## Como executar

1. Extraia o ZIP para uma pasta.
2. Abra o arquivo **`index.html`** no navegador (Chrome, Edge ou Firefox).
3. Use os botões de navegação. Não é necessário instalar bibliotecas, criar conta nem configurar banco de dados.

Para iniciar por um servidor local (opcional), abra um terminal na pasta do projeto e execute:

```bash
python -m http.server 8000
```

Depois, acesse `http://localhost:8000/`.

## Telas e funcionalidades

| Tela | Funcionalidade |
| --- | --- |
| Início | Quatro áreas principais, próximo cuidado, resumo e seletor de datas |
| Medicamentos | Nome, dose de exemplo, horários, estado e registro de tomada |
| Alimentação e água | Refeições, confirmação de realização, contador de copos com progresso visual |
| Exercícios físicos | Caminhada, alongamento e mobilidade; passos resumidos e botão de concluir |
| Atividades da mente | Escolha entre jogos para memória, atenção, linguagem e raciocínio |
| Jogo da memória | Interação com seis cartas grandes e feedback ao encontrar pares |
| Jogo de atenção | Localização de três estrelas entre nove figuras |
| Jogo de linguagem | Identificação de palavra relacionada a "livro" |
| Jogo de raciocínio | Identificação do próximo número em uma sequência |
| Calendário | Escolha de outra data, navegação entre meses e retorno ao início |

São **10 telas**, incluindo a página inicial, as quatro áreas obrigatórias, os quatro jogos e o calendário. Uma ajuda contextual está acessível em todas as telas.

## Regras de interação

- Os registros são guardados no **localStorage** do navegador.
- A demonstração começa com alguns registros fictícios preenchidos para mostrar os estados "feito" e "pendente".
- É possível adicionar registros de medicamentos, refeições, água e exercícios **somente para o dia atual**.
- O usuário pode consultar outros dias, mas o protótipo desativa os botões de registro nessas datas.
- Para apagar um registro, o sistema pede **confirmação** e oferece **Cancelar**.
- Os jogos não têm contagem regressiva; os quatro tipos de atividade geram uma indicação de conclusão para o dia atual.
- O cabeçalho oferece **Ajuda** e ajustes de tamanho das letras.
- Na navegação móvel, um botão inferior permite voltar ao início.

## Estrutura dos arquivos

```text
vivadia-prototipo/
├── index.html                 # Página única de entrada
├── estilos.css                # Identidade visual original e layout responsivo
├── aplicativo.js              # Navegação, estado, regras de registro e jogos
├── assets/
│   └── icone.svg              # Ícone vetorial original
├── FLUXO-NAVEGACAO.dot        # Fonte editável do diagrama
├── FLUXO-NAVEGACAO.svg        # Diagrama vetorial de navegação
├── FLUXO-NAVEGACAO.png        # Diagrama para inserir em slides/documentos
├── DOCUMENTACAO-IHC.md       # Justificativa do design e heurísticas
├── README.md
└── testes/
    └── teste-navegacao.js    # Testes simples sem dependências externas
```

Para executar o teste automatizado, com Node.js instalado:

```bash
node testes/teste-navegacao.js
```

## Escopo e limitações

Este é um **protótipo acadêmico**, não um aplicativo médico. Medicamentos, dosagens, refeições e metas mostrados são **fictícios/ilustrativos**. O sistema não envia notificações, não integra serviços de saúde, não autentica usuários e não sincroniza informações entre dispositivos.

Os registros ficam somente no navegador em que o protótipo é aberto. Para limpar os dados demonstrativos, abra as ferramentas do navegador, vá em *Aplicativo → Armazenamento local* e exclua a chave `vivadia-prototipo-original-v1` (ou limpe os dados locais do site). Os dados não são enviados à internet.

## Independência em relação ao projeto de referência

A implementação foi desenvolvida do zero, com uma arquitetura pequena de **página única com navegação por hash**, CSS próprio, dados fictícios próprios e elementos visuais próprios. O trabalho de referência foi consultado apenas como exemplo geral do tipo de entrega; não foram reutilizados arquivos, estilos, fontes ou trechos de código dele. A proposta prioriza exatamente as quatro áreas, a prevenção de erros e o fluxo simples do diagnóstico.

## Documentação do trabalho

- O diagrama do fluxo está em `FLUXO-NAVEGACAO.png` e em sua versão vetorial SVG.
- As justificativas da interface e **seis heurísticas de Jakob Nielsen** estão em `DOCUMENTACAO-IHC.md`.
