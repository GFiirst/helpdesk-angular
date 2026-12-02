# Contrato para o frontend

Leitura do backend local em 02/12/2026. Referências: `docs/openapi.yaml`, `docs/system-flow.md` e código de `src/` do projeto `helpdesk-nestjs`. Base padrão: `http://localhost:4321`, configurável por `PORT`. Swagger em `/docs` quando `NODE_ENV=development`. Não existe prefixo `/api` no bootstrap examinado.

## Mudanças planejadas no protótipo

O contrato atual descrito abaixo continua implementado como antes. A revisão do protótipo antecipa **Pendências**, criação por perfil em `/user/*`, pesquisa de pessoas para equipes, limites de descrição e endereço completo e edição das filiais, com consulta no Google Maps dentro da modal de detalhes. O contrato futuro está em [evolucao-api.md](evolucao-api.md). Essas rotas e validações ainda precisam ser implementadas no backend.

Atendentes (`agent`) já podem abrir chamados para si por `POST /tickets`, além de atender os chamados autorizados. Ser solicitante não atribui automaticamente o atendimento à mesma pessoa.

## Sessão e contexto

A modal **Meu perfil** e a identidade no rodapé da sidebar antecipam `GET/PATCH /users/me`, detalhados em [evolucao-api.md](evolucao-api.md). Essas rotas ainda não existem no backend; não enviar alterações de perfil a `/auth/validate` nem usar as rotas administrativas de criação para autoedição.

| Operação                     | Corpo/resultado relevante                                                                                        |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `POST /auth/login`           | `{ email, password }` → `{ expiresAt, userInfo: { id, email, roles } }` e cookies HttpOnly                       |
| `GET /auth/validate`         | `{ id, email, roles }`                                                                                           |
| `POST /auth/refresh`         | Cookie de renovação → `{ expiresAt }` e novo cookie de acesso                                                    |
| `POST /auth/logout`          | Revoga sessão e limpa cookies; idempotente                                                                       |
| `POST /auth/forgot-password` | `{ email }`; confirmação genérica mesmo se a conta não existir; pode retornar 503 por indisponibilidade do envio |
| `POST /auth/reset-password`  | `{ token, newPassword }`; senha de 5 a 100 caracteres; revoga sessões                                            |
| `POST /auth/sign-up`         | `{ name, email, password, branches: UUID[] }`; exige autorização para criar usuário                              |

Cookies `access_token` e `refresh_token` não devem ser lidos pelo JavaScript nem copiados para localStorage. Na futura integração Angular, enviar `withCredentials: true`. O backend habilita CORS com credenciais e origens explícitas em `ORIGIN`; configurar a origem usada pelo frontend. O protótipo não usa autenticação nem armazena senhas.

A renovação deve ser coordenada para evitar múltiplos refresh simultâneos e repetida no máximo uma vez por requisição elegível. Não tentar renovar indefinidamente, nem aplicar o fluxo aos próprios endpoints de login/refresh. Reenviar mutações somente quando o 401 tiver ocorrido antes de executar a operação; não repetir POST após timeout de rede incerto.

## Chamados

| Tela/ação           | Endpoint                              | Dados                                                        |
| ------------------- | ------------------------------------- | ------------------------------------------------------------ |
| Listar              | `GET /tickets`                        | Filtros abaixo e resposta paginada                           |
| Consultar           | `GET /tickets/:ticketId`              | Chamado e indicadores de SLA                                 |
| Criar               | `POST /tickets`                       | Obrigatórios: `title`, `description`, `branchId`             |
| Editar              | `PATCH /tickets/:ticketId`            | Somente `title`, `description`, `categoryId` (aceita `null`) |
| Atribuir/transferir | `PATCH /tickets/:ticketId/assignment` | `teamId`, `assignedToId`; `null` remove vínculo              |
| Alterar prioridade  | `POST /tickets/:ticketId/priority`    | `{ priority, reason }`                                       |
| Iniciar             | `POST /tickets/:ticketId/start`       | Sem corpo; exige equipe e atendente válidos                  |
| Aguardar            | `POST /tickets/:ticketId/wait`        | `{ pendingReason, reason }`                                  |
| Retomar             | `POST /tickets/:ticketId/resume`      | Sem corpo                                                    |
| Resolver            | `POST /tickets/:ticketId/resolve`     | `{ resolution }`                                             |
| Reabrir             | `POST /tickets/:ticketId/reopen`      | `{ reason }`; exige atribuição válida                        |
| Confirmar solução   | `POST /tickets/:ticketId/close`       | Sem corpo; somente solicitante                               |
| Cancelar            | `POST /tickets/:ticketId/cancel`      | `{ reason }`                                                 |

Campos opcionais de criação: `requesterId`, `categoryId`, `teamId`, `priority`, `relatedTicketId`, `slaPolicyId`. Título de 1 a 200 caracteres, descrição não vazia. Identificadores são UUIDs; o número amigável vem em `number`, distinto do `id`. A criação para outra pessoa exige `ticket_on_behalf` e valida o vínculo com a filial. Prioridade inicial padrão `medium`; a criação permite prioridade e SLA sem exigir a permissão de alteração posterior de prioridade. A política deve estar ativa e corresponder à prioridade inicial. O solicitante padrão é o usuário autenticado.

Filtros reais de listagem: `search` (título, descrição ou número), `status`, `priority`, `teamId`, `assignedToId`, `requesterId`, `branchId`, `categoryId`, `unassigned`, `isOverdue`, `createdFrom`, `createdTo`, `page`, `pageSize`. Datas em ISO; booleanos na query como `true`/`false`. Ordenação fixa por criação decrescente e ID decrescente; não há parâmetro de ordenação arbitrária. O protótipo implementa um subconjunto visual desses filtros.

Listagens de chamados, comentários, anexos, histórico, pausas e catálogos usam:

```json
{
  "items": [],
  "page": 1,
  "pageSize": 20,
  "totalItems": 0,
  "totalPages": 0
}
```

`page` inicia em 1; `pageSize` padrão 20, máximo 100. A lista de filiais é uma exceção: retorna array. Não calcular o total da fila usando apenas `items.length` da primeira página.

Os dados do chamado incluem IDs de relacionamentos, não objetos completos de solicitante, categoria e atendente. Resolver nomes de categorias/equipes pelos catálogos, e de membros pela consulta da equipe. Nomes e avatares do protótipo são dados fictícios de apresentação. Não presumir que a resposta já os fornece.

## Estados e regras

| Valor da API  | Rótulo         |
| ------------- | -------------- |
| `open`        | Aberto         |
| `in_progress` | Em atendimento |
| `pending`     | Aguardando     |
| `resolved`    | Resolvido      |
| `closed`      | Encerrado      |
| `cancelled`   | Cancelado      |

Prioridades: `low` (baixa), `medium` (média), `high` (alta), `critical` (crítica). Motivos de espera: `awaiting_requester`, `awaiting_supplier`, `scheduled_work`.

- O estado não é um campo editável via PATCH genérico. Usar a operação correspondente e renderizar a entidade retornada.
- Atribuir e iniciar são etapas distintas. Sem atendente válido, não iniciar. Remover atendente durante atendimento/espera devolve o chamado para `open`.
- O solicitante edita título, descrição e categoria apenas em `open`; suporte autorizado pode editar em estados não terminais.
- Espera pode mudar de motivo permanecendo em `pending`. Resposta pública do solicitante em `awaiting_requester` retoma o chamado automaticamente.
- Solução vira uma mensagem pública e define `resolvedAt`. Mensagem comum em `resolved` não reabre: usar `/reopen`.
- Apenas o solicitante confirma a solução manualmente. Fechamento automático depende de `TICKET_AUTO_CLOSE_HOURS`; valor padrão 0 o desabilita. Não inventar um prazo fixo na interface.
- `closed` e `cancelled` são somente leitura. Uma nova demanda pode indicar `relatedTicketId`.
- Justificativas de reabertura, cancelamento, espera e prioridade são obrigatórias; `reason` tem no máximo 1000 caracteres.

## Conversa e arquivos

| Endpoint                                                    | Uso                                                            |
| ----------------------------------------------------------- | -------------------------------------------------------------- |
| `GET/POST /tickets/:ticketId/comments`                      | Ler/enviar `{ content, isInternal? }`                          |
| `GET /tickets/:ticketId/history`                            | Histórico automático; filtro opcional `eventType`              |
| `GET /tickets/:ticketId/sla-pauses`                         | Intervalos de pausa somente leitura                            |
| `GET /tickets/:ticketId/attachments`                        | Metadados dos arquivos acessíveis                              |
| `POST /tickets/:ticketId/attachments`                       | Multipart: `file` e `commentId` opcional                       |
| `GET /tickets/:ticketId/attachments/:attachmentId/download` | Download autenticado, não usar chave de armazenamento como URL |

Para anexar a uma mensagem: criar o comentário, obter seu ID e enviar o arquivo com `commentId`. São operações separadas; se o upload falhar, manter a mensagem publicada e permitir tentar o arquivo novamente. Arquivos internos herdam a visibilidade do comentário interno. A API filtra notas, arquivos e eventos internos antes da paginação.

Extensões aceitas no validador atual: PDF, PNG, JPG/JPEG, GIF, WEBP, DOCX, XLSX e TXT, com validação de conteúdo/MIME. Limite configurável por `FILE_MAX_BYTES`, padrão 10 MiB. A interface deve indicar o limite do ambiente; não assumir que o padrão é imutável. Tratar 413 (tamanho) e 415 (formato).

## SLA

SLA é prazo de solução em minutos corridos, incluindo fins de semana. A duração é copiada da política na abertura. Alterar a política ou a prioridade depois não recalcula o prazo existente.

- `slaPolicyId=null`: sem SLA, sem pausas.
- Somente `awaiting_requester` pausa a contagem durante espera; fornecedor e agendamento não pausam.
- Retomar fecha a pausa e estende o vencimento pelo intervalo exato.
- Resolver abre pausa `awaiting_closure`. Reabrir compensa esse intervalo sem reiniciar o prazo.
- Encerrar/cancelar fecha a pausa sem estender. Resolvidos/encerrados usam `resolvedAt` para avaliar atraso.
- `isOverdue` é calculado pela API. Usar o indicador e os dados de pausa retornados; não inferir atraso apenas com `Date.now() > slaDueAt`.
- Não há alteração manual de pausas, calendário comercial, meta de primeira resposta ou aplicação retroativa de política.

## Cadastros

| Recurso    | Operações e campos                                                                                                                                    |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Equipes    | `GET/POST /support-teams`, `GET/PATCH /support-teams/:id`; `name` até 120, `description?`, `isActive?`                                                |
| Membros    | `GET /support-teams/:id/members`; `PUT/DELETE /support-teams/:id/members/:userId`                                                                     |
| Categorias | `GET/POST /ticket-categories`, `GET/PATCH /ticket-categories/:id`; `name` até 120, `description?`, `parentId?`, `defaultTeamId?`, `isActive?`         |
| Políticas  | `GET/POST /sla-policies`, `GET/PATCH /sla-policies/:id`; `name` até 120, `priority`, `resolutionMinutes` inteiro positivo até 2147483647, `isActive?` |
| Filiais    | `GET /branches` público, `GET /branches/all` e `POST /branches/create` administrativos; criação `{ name }` até 200 caracteres                         |
| Usuários   | Apenas criação autorizada em `POST /auth/sign-up`; `name` até 200, `email` até 255, `password` de 5 a 100, `branches` com ao menos um UUID v4         |

Catálogos paginados aceitam `isActive`; políticas também aceitam `priority`. Usuários comuns consultam ativos; administradores do respectivo catálogo podem consultar inativos. Não há DELETE de equipe/categoria/política exposto: desativar via `isActive=false`. Exclusão lógica é conceito do modelo, não botão a inventar. Remover membro com chamados ativos exige transferir/desatribuir antes. A criação atual não recebe papel no DTO e atribui somente `user`. O novo seletor de perfil do protótipo depende das rotas planejadas em [evolucao-api.md](evolucao-api.md); não enviar esse perfil para `/auth/sign-up`.

## Acesso e lacunas

Papéis padrão: `user`, `agent`, `manager`, `admin`. Autorização efetiva combina permissões CASL, filiais e equipes; o nome do papel sozinho não é suficiente. Solicitantes continuam vendo os próprios chamados após mudar de filial. Atendentes precisam de permissão e vínculo com equipe e filial; gestores operam nas próprias filiais; administradores têm escopo geral.

| Lacuna atual                                          | Consequência / caminho proposto                                                                                                                                                                                                       |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Login/validate só retornam `id`, `email`, `roles`     | Não há nome, permissões efetivas, filiais ou equipes da sessão. Antes de menus e seletores confiáveis, ampliar o contrato autenticado ou criar um endpoint de contexto. O seletor de perfil e os nomes do protótipo são demonstração. |
| `UsersController` não expõe listagem/consulta         | Não existe `GET /users`. O protótipo já oculta UUIDs e antecipa seleção nominal. Implementar as consultas autorizadas planejadas para disponíveis da equipe e solicitantes antes de integrar esses seletores.                         |
| Filiais públicas não equivalem às filiais do usuário  | Não liberar qualquer filial do catálogo como se fosse autorizada; obter os vínculos pelo contexto a ser implementado.                                                                                                                 |
| Sem endpoints para papéis, permissões e departamentos | Manter essas áreas fora do frontend inicial.                                                                                                                                                                                          |
| Sem endpoint de métricas globais ou séries temporais  | Obter contagens atuais por consultas filtradas com `pageSize=1` e `totalItems`; projetar backend específico se houver necessidade de agregações.                                                                                      |
| Sem notificações/realtime                             | Atualizar após ações e oferecer recarregar; não desenhar uma central de notificações funcional inexistente.                                                                                                                           |

Filiais administrativas ainda têm regra adicional nos services de filiais; ser `admin` no menu não garante que a operação será aceita. A interface deve tratar 403/409, sem prometer autorização pelo papel.

## Erros

O filtro HTTP retorna `{ statusCode, error, message, path, timestamp }`; `message` pode ser string ou array. Tratar 400 por validação, 401 por sessão, 403 por acesso, 404 por recurso, 409 por conflito, 413/415 por upload, 429 por limite e 5xx por indisponibilidade. Campos desconhecidos são rejeitados: enviar apenas os campos do DTO, sem nomes, avatares, rótulos ou estado de interface.
