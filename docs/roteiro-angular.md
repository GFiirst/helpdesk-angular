# Aprender Angular construindo o Helpdesk

O protótipo em `prototipo/` é uma referência para refazer com componentes Angular. Não precisa copiar o JavaScript demonstrativo nem implementar tudo ao mesmo tempo.

## 1. Estrutura visual e navegação

Criar o layout com menu, cabeçalho e área de conteúdo. Transformar cores em variáveis CSS e construir componentes de botão, badge e estado vazio. Aprender templates, bindings, componentes standalone e rotas. Primeiro marco: navegar entre início, chamados e novo chamado com dados locais tipados.

## 2. Lista de chamados

Definir tipos a partir do contrato (`Ticket`, `TicketStatus`, `TicketPriority`, `PagedResponse<T>`). Construir tabela e filtros como componentes, mantendo filtros na URL quando útil. Aprender inputs/outputs, controle de fluxo de template e estado com signals. Primeiro usar um array local; depois trocar a origem por um service HTTP. Acrescentar a aba Pendências do responsável autenticado, com o contrato planejado em [evolucao-api.md](evolucao-api.md).

## 3. Formulário de abertura

Usar Reactive Forms, rótulos, mensagens e validações compatíveis com o DTO. Separar o modelo do formulário do payload. Filtrar SLA pela prioridade, limpar política incompatível e converter seleção vazia em campo omitido. Ao criar, navegar para o ID devolvido. Limitar descrição a 5.000 caracteres, exibir máximo e contador. Marco: criar um chamado local com validação sem duplicar o estado em vários componentes.

## 4. Autenticação e leitura real

Confirmar primeiro as lacunas de contexto em [api.md](api.md). Configurar HttpClient, URL base e credenciais por cookie. Implementar login, validate, logout, guard de navegação e renovação coordenada. Consumir chamados e catálogos com estados de carregamento, erro e vazio. Guard protege a navegação; autorização continua no backend.

## 5. Detalhe e ações

Separar página, conversa, painel de informações e formulários de ação. Cada ação usa seu endpoint, aguarda sucesso e substitui o chamado pela resposta atual. Implementar inicialmente abertura → atribuição → início → solução → confirmação; acrescentar espera, cancelamento e reabertura. Marco: não existe seletor genérico que altera `status` diretamente.

## 6. Conversa, anexos e histórico

Paginar cada aba de forma independente. Criar comentários, distinguir notas internas, enviar `FormData` e baixar como arquivo autenticado. Preservar um comentário já salvo se o envio do anexo falhar. Exibir `isOverdue` e pausas conforme o servidor.

## 7. Administração

Adicionar equipes/membros, categorias, SLA, criação de usuário e filiais conforme acesso real. Começar por categoria e equipe, com descrições limitadas a 1.000 caracteres. Implementar pesquisa/seleção de membros sem UUID visível e criação por perfil usando as rotas planejadas, após disponibilizadas pelo backend. Evitar uma tela de usuários completa até existir uma API de consulta autorizada. Políticas trabalham com minutos corridos; desativação substitui um botão de exclusão inexistente.

## Estrutura futura sugerida

```text
src/app/
  core/                 # sessão, cliente HTTP, interceptors, guards
  layout/               # menu, cabeçalho e estrutura da aplicação
  shared/ui/            # badge, estado vazio, feedback, paginação
  features/
    auth/               # entrada e recuperação de senha
    overview/           # resumo atual autorizado
    tickets/            # lista, abertura, detalhe e ações
    support-teams/      # equipes e membros
    ticket-categories/  # categorias
    sla-policies/       # políticas
    users/              # criação autorizada
    branches/           # filiais
```

Essa estrutura é uma proposta para a próxima fase; nenhum arquivo Angular foi criado ou alterado nesta entrega.

## Verificação em cada etapa

- Conferir a tela em desktop, celular e navegação por teclado.
- Testar o resultado de uma ação, incluindo uma falha relevante, sem testar somente detalhes internos.
- Conferir o payload e os cookies na aba Network do navegador quando integrar a API.
- Para operações de suporte, validar com contas de solicitante e atendente: ocultar um botão não garante que o servidor bloqueia a operação.
- Só avançar quando conseguir explicar o fluxo de dados entre template, componente, formulário e service.
