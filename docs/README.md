# Protótipo do frontend Helpdesk

Referência visual e funcional para construir o frontend Angular aos poucos, a partir da API NestJS existente. O Angular em `src/` permanece intacto.

## Abrir o protótipo

Abra [prototipo/index.html](prototipo/index.html) diretamente no navegador. Não exige instalação, internet, Angular ou API em execução. Opcionalmente, na raiz do projeto:

```bash
python3 -m http.server 8080 --directory docs/prototipo
```

Acesse `http://localhost:8080`. Encerre o servidor com `Ctrl+C`.

Em **Filiais**, clique em qualquer ponto da linha para abrir a modal de detalhes e editar nome/endereço. A lista exibe nome e endereço, sem link do Maps. Cadastro e edição usam um campo de endereço completo e uma área de mapa com consulta no Google Maps. Sem chave, a consulta abre o Google Maps em outra aba. Para habilitar o mapa incorporado, preencha a chave de navegador da Maps Embed API em [prototipo/config.js](prototipo/config.js) e use o servidor HTTP em uma origem autorizada. A chave não acompanha o projeto. A integração de mapas usa internet; as demais telas continuam locais.

## Experimentar

1. Explore a visão geral e abra um chamado na tabela.
2. Use os filtros em **Chamados**, incluindo os sem responsável e os atrasados. Como atendente, abra **Pendências** para ver apenas os chamados ativos atribuídos a Bruno Lima.
3. Abra **Novo chamado** e escolha categoria, prioridade e um SLA compatível.
4. Na tela do chamado, atribua uma equipe/atendente, inicie o atendimento, coloque em espera e registre a solução.
5. Troque o perfil de demonstração para **Solicitante**. Os chamados desse perfil pertencem à pessoa fictícia Ana Souza. Confirme a solução ou reabra com justificativa.
6. Como **Gestor** ou **Administrador**, abra **Equipes → Ver membros**, pesquise as pessoas disponíveis e selecione quem adicionar. Explore também categorias, SLA e criação de usuário com perfil. Filiais aparecem apenas para o administrador.
7. No rodapé da sidebar, clique no perfil para editar os dados fictícios em **Meu perfil**, ou no ícone de sair para visualizar entrada, recuperação e redefinição de senha. Alterar e-mail ou senha no perfil simula nova entrada; nenhuma senha é armazenada. A entrada aceita dados fictícios e mantém o perfil de demonstração selecionado.

Todos os dados são fictícios e ficam apenas em memória. Recarregar a página restaura os exemplos. O seletor de perfil representa os papéis padrão para revisão das telas; não implementa a autorização real. A faixa superior identifica o modo de protótipo; o seletor de perfil fica na sidebar. Não digite credenciais reais.

## Conteúdo

| Arquivo                                      | O que consultar                                              |
| -------------------------------------------- | ------------------------------------------------------------ |
| [prototipo/index.html](prototipo/index.html) | Protótipo navegável e responsivo                             |
| [design.md](design.md)                       | Paleta azul, componentes, telas, acessibilidade e estados    |
| [api.md](api.md)                             | Operações reais, regras, contratos e lacunas para integração |
| [roteiro-angular.md](roteiro-angular.md)     | Sequência sugerida para aprender implementando               |

Consulte também [evolucao-api.md](evolucao-api.md) para as mudanças planejadas que já aparecem no protótipo.

## Revisão solicitada

O protótipo já inclui a lista pessoal de pendências, seleção de perfil na criação, membros pesquisáveis sem UUID visível, placeholders nas equipes e limites/contadores nas descrições. Filiais mostram nomes e endereços em linhas inteiramente clicáveis; edição e consulta Maps ficam na modal de detalhes. Os botões de fechar modais têm área de 48 × 48 px. Campos e botões não recebem contorno extra ao clique; o foco por teclado continua visível. [evolucao-api.md](evolucao-api.md) distingue os novos contratos planejados do que o NestJS já implementa.

## Base e limites

API examinada em `/home/giorno/Área de trabalho/projetos/helpdesk-nestjs`, em 02/12/2026. Foram consultados `docs/openapi.yaml`, `docs/system-flow.md`, controllers, DTOs e services de autenticação, chamados e catálogos. O código implementado prevalece sobre sugestões de interface.

O protótipo cobre a composição das telas e simula os principais caminhos, incluindo formulários, filtros, transições e notas internas. Não executa requisições, uploads, downloads de arquivos ou envio de e-mail. Não reproduz transações, paginação de servidor, renovação de sessão nem o cálculo completo de SLA. Prazos e anexos de exemplo são identificados na interface; os critérios reais estão em [api.md](api.md).

Não há indicadores globais, relatórios, notificações ou gráficos históricos na API atual. Os cartões do protótipo resumem somente o conjunto fictício visível. Uma versão conectada pode usar `totalItems` de consultas filtradas para contagens atuais, respeitando o escopo autorizado, sem inventar uma rota de dashboard.

## Verificação da entrega

As interações foram verificadas em DOM simulado com JSDOM: telas nos quatro perfis, filtros/paginação, criação, atribuição, transições, conversa, cadastros e formulários de acesso. A revisão verifica também a lista pessoal, seleção de membros pesquisável, perfis de criação e limites de descrição. Também foram conferidos sintaxe JavaScript, parse CSS, escape de conteúdo, rótulos, IDs e referências ARIA. Esses checks não equivalem a uma auditoria completa de acessibilidade. Não houve revisão visual em navegador neste ambiente; conferir composição, rolagem, foco e responsividade ao abrir o HTML.
