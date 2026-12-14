# App Ebook — Ebook Profissional

Aplicativo web responsivo para uma livraria digital, com catálogo de e-books, área do usuário e biblioteca.

## Tecnologias

- React 19
- TanStack Start e TanStack Router
- Vite
- Tailwind CSS
- Base44 SDK (autenticação e serviços da plataforma)
- Cloudflare Workers / Wrangler para o runtime de build

## Funcionalidades presentes no código

- Interface responsiva com navegação inferior.
- Catálogo inicial de e-books e componentes de capa.
- Área autenticada, biblioteca e página de conta.
- Fluxos de login, cadastro, recuperação de senha e MFA.
- Componentes preparados para integração com serviços da plataforma.

> Observação: autenticação social, envio de SMS, pagamentos, entrega de arquivos PDF e progresso de leitura dependem de configuração e validação dos serviços correspondentes no ambiente Base44. A presença de dependências ou componentes no código não significa que essas integrações estejam ativas em produção.

## Executar localmente

Requer Node.js compatível com as versões do projeto e npm.

```bash
npm ci
```

Para desenvolvimento com os serviços Base44:

```bash
npx base44 login
npx base44 link
npx base44 dev
```

Build:

```bash
npm run build
```

Verificação estática:

```bash
npm run lint
```

## Configuração

O projeto usa o SDK e o runtime da Base44. Para executar fluxos que dependem da plataforma, conecte o projeto a um aplicativo Base44 autorizado e configure os provedores necessários no painel da plataforma.

Não coloque tokens, senhas, chaves privadas ou credenciais em arquivos versionados. Use os recursos de secrets do provedor de hospedagem. O arquivo `.env.example` pode documentar apenas nomes de variáveis, sem valores reais.

## Estrutura

- `src/routes/`: páginas e rotas.
- `src/components/book/`: componentes de e-books.
- `src/components/auth/`: telas e componentes de autenticação.
- `src/components/ui/`: biblioteca de componentes de interface.
- `src/data/`: dados de demonstração.
- `base44/`: configuração e entidades da aplicação.

## Imagens e capas

Este snapshot contém os componentes e dados que controlam as capas. Não havia arquivos de imagem locais no diretório do projeto no momento da exportação; capas referenciadas por URLs externas continuam dependendo dessas fontes.

## Segurança e conteúdo

- Arquivos de ambiente, credenciais e artefatos locais não devem ser enviados ao repositório.
- Não inclua PDFs comerciais ou livros protegidos por direitos autorais sem autorização.
- Antes de publicar uma versão de produção, configure e teste autenticação, pagamentos, permissões e entrega dos arquivos.

## Hospedagem

O fluxo de publicação suportado pelo projeto é o da Base44:

```bash
npx base44 deploy
```

O repositório GitHub mantém o código-fonte e não substitui a configuração do ambiente Base44.
