# Publicação do Emdash na DigitalOcean

## Estado da migração

- O site agora é uma aplicação Astro SSR com adaptador Node.
- O blog lê seus artigos do Emdash.
- O seed versionado contém 31 artigos publicados, conciliados com produção em 01/12/2026.
- A data sozinha não publica um rascunho migrado. A publicação exige aprovação no painel.
- O admin fica em `/_emdash/admin` e usa passkey no primeiro acesso.

## Infraestrutura obrigatória

O componente atual precisa ser convertido de **Static Site** para **Web Service**. O disco local de um App da DigitalOcean é efêmero, então não deve guardar o banco nem as imagens do CMS.

Provisionar:

1. PostgreSQL gerenciado para o conteúdo e as configurações do Emdash.
2. DigitalOcean Spaces, ou outro storage S3 compatível, para imagens e uploads.
3. Um Web Service com Node.js 22.

Comandos do serviço:

```text
Build: npm ci && npm run build
Run:   npm run start
Health check após bootstrap: /health
```

Copiar as variáveis de `.env.example` para o App Platform. Como a configuração do Emdash é criada no build do Astro, as variáveis de banco, storage e criptografia precisam estar disponíveis no escopo de **build e run**. Nunca colocar valores reais no Git.

## Ordem segura de publicação

1. Criar PostgreSQL e Spaces.
2. Configurar todas as variáveis e gerar `EMDASH_ENCRYPTION_KEY` com `npx emdash secrets generate`.
3. Fazer deploy em um componente de staging ou domínio temporário. No primeiro bootstrap, usar uma verificação TCP de inicialização: `/health` é readiness do CMS e depende da coleção de artigos importada. Habilitar o health check HTTP `/health` somente após o passo 5.
4. Abrir `/_emdash/admin`, concluir o primeiro acesso por passkey e importar o seed com conteúdo.
5. Conferir home, blog, um artigo publicado, um rascunho, upload de imagem e preview.
6. Só então apontar o domínio de produção para o Web Service.

O passo 4 precisa ser feito pela pessoa que administrará o conteúdo, no dispositivo onde a passkey será guardada. Manter uma cópia segura da chave de criptografia; perdê-la impede recuperar segredos cifrados do CMS.

## Checklist pós-publicação

- `/health` responde 204.
- `/_emdash/admin` mostra login, sem erro 500.
- `/blog` contém os 31 artigos do snapshot de migração; artigos novos permanecem rascunhos até aprovação.
- Um artigo publicado responde 200; um rascunho sem preview responde 404.
- O GA4 `G-6RJEY1WCFN` dispara uma única configuração por página.
- URLs terminadas em `/` redirecionam para a canonical sem barra.
- Uploads continuam disponíveis após um novo deploy.

Referências: [Node.js](https://docs.emdashcms.com/deployment/nodejs/), [banco de dados](https://docs.emdashcms.com/deployment/database/), [storage](https://docs.emdashcms.com/deployment/storage/) e [seed](https://docs.emdashcms.com/themes/seed-files/).

## Inspeção de 01/12/2026

O app `elisa-astro-site` (ID `8789faa7-db9a-4774-a4e4-d0513de93685`) mantém um Static Site gratuito na App Platform, branch `main`, deploy `d6fbf36`. A interface indica erro de autenticação GitHub. O componente não tem variáveis de banco/storage; o projeto Elisa não lista banco ou Spaces. Não converter para serviço pago sem aprovação de custos. As correções do site estático são entregues separadamente da migração CMS.

A migração preserva o perfil clínico atualizado e o snapshot dos 31 artigos de produção em `scripts/published-blog-migration.json`. Não adicionar todos os futuros arquivos automaticamente ao snapshot: ele representa somente publicação já verificada. Seeds incompletos falham; conteúdos novos ficam como rascunhos. `/sitemap-index.xml` e `/sitemap-0.xml` continuam atendidos. Se o CMS falhar, o sitemap retorna 503 sem cache, em vez de excluir silenciosamente as URLs dos artigos.
