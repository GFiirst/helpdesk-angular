# Direção visual e telas

## Identidade

Nome de trabalho: **Helpdesk**. Interface clara, com navegação azul marinho, ações azuis e superfícies em azul muito claro. A prioridade visual é encontrar o chamado, entender sua situação e identificar a próxima ação.

O protótipo usa apenas o nome em texto, sem logo. O logo Angular é opcional para uma futura apresentação do projeto; não é necessário para a identidade do sistema.

## Paleta

Os valores abaixo são os mesmos tokens de `prototipo/styles.css`.

| Token               | Cor                   | Uso                                     |
| ------------------- | --------------------- | --------------------------------------- |
| `--navy`            | `#102C54`             | Navegação, títulos e texto de destaque  |
| `--primary`         | `#1D4ED8`             | Botões principais, links e foco         |
| `--primary-hover`   | `#1E40AF`             | Interação com ações principais          |
| `--blue-soft`       | `#EAF1FF`             | Seleção, mensagens informativas         |
| `--sky`             | `#38BDF8`             | Destaques decorativos sobre azul escuro |
| `--canvas`          | `#F3F6FC`             | Fundo da aplicação                      |
| `--surface`         | `#FFFFFF`             | Formulários, tabelas e painéis          |
| `--text`            | `#20324D`             | Texto principal                         |
| `--muted`           | `#52647D`             | Texto secundário                        |
| `--border`          | `#DCE4F0`             | Divisórias e bordas                     |
| `--success` / fundo | `#166534` / `#DCFCE7` | Resolvido e encerrado                   |
| `--warning` / fundo | `#854D0E` / `#FEF3C7` | Espera e atenção                        |
| `--danger` / fundo  | `#991B1B` / `#FEE2E2` | Atraso, cancelamento e erro             |

Verde, âmbar e vermelho são cores semânticas complementares. Todos os estados recebem texto; a cor nunca é a única explicação. Os contrastes de texto normal das combinações acima superam 4,5:1. O azul claro decorativo não é usado para texto sobre branco.

## Composição

- Navegação lateral com visão geral, chamados e cadastros autorizados. Sidebar limitada à altura útil da tela, com rolagem do menu quando necessária; conteúdo principal rola de forma independente. Perfil e ícone de sair ficam no rodapé da sidebar. O seletor de perfil de demonstração fica na sidebar, abaixo da marca. Não há header global acima do conteúdo.
- Conteúdo com largura máxima de 1440 px, espaçamento baseado em múltiplos de 4 px e bordas de 12 a 18 px.
- Fonte do sistema, sem download externo. Corpo em 16 px, rótulos em 14 px e metadados em 13 px; títulos de 24 a 38 px.
- Botão principal para a próxima ação do fluxo. Operações secundárias com borda; operações destrutivas com texto vermelho e confirmação acompanhada de justificativa.
- Em telas menores, a navegação vira uma faixa horizontal rolável; formulários e detalhe passam para uma coluna. Tabelas preservam os campos por rolagem horizontal.
- Campos, botões e links sem contorno extra ao clicar, com foco visível ao navegar por teclado; links e botões semânticos, labels associados, avisos em região viva, diálogos com foco inicial e fechamento por Escape. Respeitar preferência por movimento reduzido.

## Mapa de telas

| Tela/rota futura sugerida | Conteúdo e comportamento                                                                                                                                        |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/entrar`                 | E-mail, senha, recuperação. Sem inscrição pública.                                                                                                              |
| `/recuperar-senha`        | E-mail e resposta genérica de confirmação.                                                                                                                      |
| `/redefinir-senha`        | Token recebido por e-mail e nova senha; após sucesso, entrar novamente.                                                                                         |
| `/inicio`                 | Resumo atual dos chamados visíveis, atalhos e chamados recentes.                                                                                                |
| `/chamados`               | Busca, estado, prioridade, filial, sem responsável, atraso e paginação. Escopo imposto pelo servidor.                                                           |
| `/pendencias`             | Lista pessoal de chamados ativos atribuídos ao usuário autenticado; somente perfis com atendimento.                                                             |
| `/chamados/novo`          | Título, descrição, filial, categoria, equipe opcional, prioridade, SLA opcional e vínculo com chamado anterior. Solicitante alternativo apenas com autorização. |
| `/chamados/:id`           | Descrição, conversa, anexos, histórico, pausas de SLA e painel de situação/atribuição. Ações conforme estado e acesso.                                          |
| `/equipes`                | Nome, descrição, atividade; criação/edição e membros por equipe.                                                                                                |
| `/categorias`             | Nome, descrição, categoria pai, equipe padrão e atividade.                                                                                                      |
| `/politicas-sla`          | Nome, prioridade, minutos corridos de resolução e atividade.                                                                                                    |
| `/usuarios/novo`          | Criação autorizada: perfil de acesso, nome, e-mail, senha inicial e filiais. O perfil determina a rota planejada `/user/*`.                                     |
| `/filiais`                | Lista com nomes e endereços em linhas inteiramente clicáveis; detalhes, mapa e edição na mesma modal. Administração conforme acesso.                            |

## Modais e localização das filiais

A modal **Meu perfil** abre pelo perfil no rodapé da sidebar. Segue a referência enviada: bloco de dados com nome completo, e-mail, nova senha opcional, confirmação e botão Salvar dados; bloco de papéis somente para consulta; botão Fechar no rodapé. Confirmação de senha desabilitada até preencher nova senha. Alterações no nome atualizam o rodapé; mudança de e-mail/senha solicita nova entrada. Não há edição de papéis por autoatendimento. Em telas pequenas, os campos ficam em uma coluna e o rodapé da sidebar continua acessível.

O fechamento de todas as modais usa um botão de 48 × 48 px, com X de 32 px e nome acessível. Clique em botões não deixa contorno azul de foco; Tab continua indicando o controle ativo.

A modal de filial segue a referência enviada: nome, endereço completo em um campo, área de mapa e ações Cancelar/Cadastrar. Endereço limitado a 500 caracteres. Antes de digitar, a área mostra o estado vazio. Com endereço, permite consultar a localização no Google Maps; prévia incorporada depende da chave configurada em `prototipo/config.js`. A tabela mostra nomes e endereços em linhas inteiramente clicáveis. Clicar abre a mesma modal com nome/endereço preenchidos, mapa e botão Salvar alterações; não exibe link Maps na lista. Cancelar/fechar descarta alterações não salvas. Endereços de exemplo são fictícios.

## Revisão dos fluxos

- `/pendencias`: somente a lista atribuída à pessoa logada nos estados aberto, em atendimento e aguardando; exclui resolvidos e finalizados. A aba é de trabalho pessoal, não uma fila geral de equipe.
- `/equipes`: o modal de membros mostra membros atuais à esquerda e pessoas elegíveis à direita, com pesquisa por nome/e-mail e seleção múltipla. Não exibe UUIDs de usuários.
- `/usuarios/novo`: gestores criam solicitantes e atendentes; administradores também podem criar gestores e administradores. O backend deve atribuir o papel pela rota escolhida.
- Descrição do chamado: até 5.000 caracteres. Descrição de equipe/categoria: até 1.000. Criação e edição mostram limite e contador.
- Campos de criação de equipe trazem exemplos em placeholders, preservando labels.
- Atendentes podem abrir chamados para si. Solicitante e responsável pelo atendimento são relações independentes.

As mudanças de contrato são **planejadas** e estão detalhadas em [evolucao-api.md](evolucao-api.md). O protótipo demonstra os novos fluxos; o código do backend continua no contrato anterior.

Nas tabelas de chamados, a linha inteira abre os detalhes, incluindo número, estado, prioridade, responsável e SLA. O comportamento vale para Chamados, Pendências e chamados recentes na visão geral. O título continua sendo um link para navegação por teclado e abertura em outra aba.

## Detalhe do chamado

O cabeçalho contém número, título e estado. À esquerda ficam descrição e abas de conversa, anexos, histórico e pausas. À direita, prioridade, filial, categoria, equipe, responsável e SLA. O painel de ações acompanha o estado:

| Estado                | Próximas ações de suporte                                                              | Ações do solicitante do chamado                                                  |
| --------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Aberto                | Atribuir, iniciar com equipe e atendente válidos, editar, alterar prioridade, cancelar | Editar, comentar, anexar e cancelar                                              |
| Em atendimento        | Aguardar, resolver, transferir, editar, alterar prioridade, cancelar                   | Comentar, anexar e cancelar                                                      |
| Aguardando            | Retomar, mudar motivo, resolver, transferir, editar, alterar prioridade, cancelar      | Responder, anexar e cancelar                                                     |
| Resolvido             | Reabrir com motivo, ajustar dados/atribuição conforme autorização                      | Confirmar solução, reabrir com motivo, comentar/anexar sem reabertura automática |
| Encerrado / cancelado | Consulta e criação de nova demanda relacionada                                         | Consulta e criação de nova demanda relacionada                                   |

O protótipo simplifica ações secundárias e simula o atendimento como operador com acesso ao conjunto demonstrado. O servidor sempre decide se uma ação concreta é permitida. Confirmar solução manualmente é exclusivo do solicitante, mesmo para administrador.

Notas internas usam bloco âmbar com a identificação **Nota interna · somente suporte**. Nunca aparecem no perfil solicitante. Upload de arquivo interno deve estar associado ao comentário interno; não basta marcar o arquivo separadamente.

SLA exibe estados distintos: **Sem SLA**, **No prazo**, **Atrasado**, **Pausado — aguardando solicitante** e **Solução registrada — aguardando confirmação**. Não usar uma barra de progresso que sugira percentual de trabalho concluído.

## Estados para a implementação conectada

| Situação               | Interface esperada                                                                                   |
| ---------------------- | ---------------------------------------------------------------------------------------------------- |
| Carregando             | Skeleton de tabela/painel e ações de envio desabilitadas durante a operação.                         |
| Lista vazia            | “Nenhum chamado encontrado”, limpar filtros e abrir chamado se permitido. Implementado no protótipo. |
| Sucesso                | Confirmação textual e atualização da entidade retornada. Simulado no protótipo.                      |
| Validação              | Mensagem próxima ao campo, preservando conteúdo digitado; resumo acessível quando necessário.        |
| Sessão expirada        | Uma tentativa coordenada de renovação; se falhar, tela de entrada.                                   |
| Acesso negado          | Tela 403, caminho para voltar; esconder controles não substitui autorização.                         |
| Recurso indisponível   | Tela 404 sem expor dados fora do escopo.                                                             |
| Conflito de operação   | Explicar a resposta 409 e recarregar o chamado antes de oferecer outra transição.                    |
| Limite de requisições  | Mensagem 429 com orientação para aguardar; sem tentativas automáticas ilimitadas.                    |
| Falha de rede/servidor | Erro com tentar novamente, preservando o formulário.                                                 |

Os estados de rede e sessão são especificações para a próxima fase; não são encenados com chamadas falsas no protótipo.
