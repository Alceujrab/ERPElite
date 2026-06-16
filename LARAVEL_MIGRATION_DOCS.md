# Elite Veículos e Locadora - Guia de Migração para Arquitetura Laravel

Este documento foi preparado pela inteligência artificial do AI Studio para ser lido pelo próximo agente de IA (como o Antigravity, Cursor, Windsurf, ou qualquer outro baseado em base de código local ou remota). Ele contém as definições do projeto "Elite Veículos e Locadora", extraídas do seu prompt de inicialização e do que foi prototipado em React até o momento.

Use este guia como a cartilha para a recriação deste protótipo como um monolito robusto utilizando a TALL Stack original que você solicitou.

---

## 1. Escopo e Propósito do Projeto
A plataforma "Elite Veículos e Locadora" é um software de gestão (SaaS/ERP) especializado em revendas de veículos. O objetivo desta migração é substituir as telas prototipadas estáticas com React por um sistema full-stack focado no uso de Domain-Driven Design (DDD), eventos nativos, jobs e ferramentas modernas da comunidade PHP. 

## 2. Stack Tecnológico Definido
O ambiente de desenvolvimento DEVE seguir estritamente o stack abaixo:
- **Linguagem**: PHP 8.4+
- **Framework Core**: Laravel 13
- **Frontend / Reatividade**: Livewire 3 (utilizar a sintaxe/componentização base do *Volt*) + Alpine.js
- **Estilização**: Tailwind CSS 4 nativo, sem frameworks externos de UI, recriando as decisões do protótipo exportado.
- **Banco de Dados**: PostgreSQL 17. Implementar Busca de Texto Completo (Full-Text Search) possivelmente via Meilisearch.
- **Cache, Sessões e Filas**: Redis + Laravel Horizon.
- **Tempo-real WebSockets**: Laravel Reverb.
- **Autenticação**: Laravel Breeze combinado com Spatie Permission para controle RBAC e Multi-tenant.
- **APIs**: Restful e GraphQL (Lighthouse).

## 3. Identidade Visual (Design System do Protótipo)
Para a transição da fidelidade visual do React (`.tsx`) para o Blade (`.blade.php`), o novo agente deve aplicar as seguintes referências cromáticas estritas em Tailwind:

- **Modo Escuro (Padrão)**: O projeto inteiro flui sobre tons muito escuros para maximizar contraste em painéis (SaaS).
- **Background Base da Aplicação**: Fundo global `bg-[#0A0A0B]`.
- **Fundo dos Cards/Painéis/Abas**: Uso de `bg-[#141417]`.
- **Bordas Delicadas**: Emprego de separadores ultrafinos usando `border-white/5` ou `border-white/10`.
- **Textos**: 
  - Títulos principais: `text-white`.
  - Informativos / Texto corrido: `text-slate-200` e `text-slate-400`.
- **Cor Primária/Acentuação**: A paleta gira ao redor do "Amber". A cor de ações principais é o `#f59e0b` (`amber-500` no Tailwind).
- **Tipografia nos Botões**: Estilo limpo de leitura (`font-bold uppercase tracking-wider text-xs`). Utilizar `text-[#141417]` interligados em fundos Amber ou Green.
- **Glassmorphism**: Aplicação de `backdrop-blur-md` aos cabeçalhos (Header) de ERP e também da página oficial (`WebsiteView`).

## 4. De/Para de Componentes para o Laravel

O código fonte de referência contido nesta exportação possui a pasta `src/components/views`. O agente de Laravel deve converter esses arquivos para Livewire:

| React File (Exportado) | Destino Recomendado no Escopo Laravel | Notas de Migração do Comportamento |
| ---------------------- | ------------------------------------- | ----------------------------------- |
| `App.tsx` & `Sidebar.tsx` | `resources/views/components/layouts/app.blade.php` | O contêiner pai gerencia a navegação e a responsividade da barra lateral usando `Alpine.js` (`x-data`). |
| `DashboardView.tsx` | `app/Livewire/Dashboard.php` | Traduzir lógicas para gráficos. Pode ser conectado a `Chart.js` gerenciado por um subcomponente com dispatch de propriedades pelo PHP. |
| `InventoryView.tsx` | `app/Livewire/Inventory/Index.php` | Conectar busca dinâmica e requisições FIPE. |
| `SalesView.tsx` | `app/Livewire/Commercial/Sales.php` | O simulador de faturamento (venda rapida) deve ser reativo através do Livewire com validação Server-Side das condicionantes (juros). |
| `CrmView.tsx` | `app/Livewire/Crm/Kanban.php` | Utilizar Livewire Sortable para o controle de "arrastar e soltar" dos cartões entre as listagens (Lead > Negociando > Fechado). |
| `FinanceView.tsx` | `app/Livewire/Financial/Manager.php` | Contém 3 Abas: Conciliação, Pagar e Receber. Manter este subroteamento em tempo real através do Livewire State. |
| `ShopView.tsx` | `app/Livewire/Workshop/Index.php` | Monitorização de Ordem de Serviço, tempo e mecânicos. |
| `WebsiteView.tsx` | `resources/views/welcome.blade.php` | Tela não-autenticada, carregada de SSR, otimizada para SEO, consultando a listagem de carros publicos na tabela do BD. |

## 5. Estrutura do Banco de Dados PostgreSQL a ser Gerada
*O agente deve planejar as Migrations com soft-deletes, multi-tenancy robusta e uso intensivo de chaves estrangeiras apropriadas (UUIDs ou BigInt IDs).*

- **tenants**: Configurações específicas da revenda (Nome, CNPJ, Plano).
- **users**: Usuários da loja (funcionários credenciados).
- **vehicles**: Entidade chave. Colunas: `marca`, `modelo`, `ano_fab`, `ano_mod`, `cor`, `placa`, `chassi`, `renavam`, `km`, `combustivel`, `status`, `valor_tabela`, `valor_venda`.
- **vehicle_media**: Relacionamento polinomial para fotos.
- **customers**: (Clientes e Fornecedores) PF e PJ. Com sub-registros em logradouros (`addresses`) e contatos (`phones`).
- **purchases / sales**: Registros de faturamento relacionando o cliente a um veículo.
- **financial_transactions**: Lançamentos financeiros para a tela do fluxo de caixa e Pagar/Receber. Conter: `type` (entrada/saida), `status`, `amount`, `due_date`, `paid_date`.
- **crm_opportunities**: Pipeline de negociação do veículo (`stage`).

## 6. Prompt Starter para o Novo Workflow
Se você estiver submetendo este projeto exportado para o Antigravity, Cursor, Windsurf ou Gemini Pro em outro ambiente nativo, use este prompt de "kick-off":

> **Instruções Iniciais para Agente de Programação:**
> Olá, você atuará como Engenheiro Principal focando na criação deste novo projeto ERP chamado "Elite Veículos e Locadora".
> Eu importei a base deste protótipo visual em React para a pasta do seu atual diretório e gerei o guia \`LARAVEL_MIGRATION_DOCS.md\`.
> 1. Inicie a configuração do Laravel 13, Livewire + Volt e Tailwind CSS.
> 2. Leia atenciosamente as estruturas listadas no `LARAVEL_MIGRATION_DOCS.md`.
> 3. Traduza minha Sidebar (`Sidebar.tsx`), App (`App.tsx`) e o Dashboard (`DashboardView.tsx`) para componentes Laravel exatos visualmente (CSS). A mesma estrutura sombria (`#0A0A0B`), cores e ícones (lucide/blade-icons).
> 4. Defina as Migrations PostgreSQL que servirão de base ao multi-tenant da aplicação. Em seguida, pare e me mostre o que você construiu.
