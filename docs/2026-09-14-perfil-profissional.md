# Perfil profissional — atualização de 14/09/2026

Fonte primária: texto enviado por Mateus no tópico Elisa em 14/09/2026, para atualizar o site.

## Informações confirmadas

- Nome: Elisa Filgueiras Fontes.
- Registro: CRP 05/62794 RJ.
- Psicóloga com formação e atuação clínica na abordagem psicanalítica.
- Público: jovens, adultos e idosos.
- Dez demandas relacionadas no texto original e acolhimento/acompanhamento psicológico de trabalhadores.

O texto integral de apresentação, demandas e acompanhamento de trabalhadores está em `src/content/pages/sobre.md`. O módulo `src/data/clinicalProfile.ts` compartilha identificação, descrição, demandas e texto de saúde mental no trabalho entre os componentes e metadados. Não há novas dependências ou rotas.

## Escopo

- Página Sobre, home, rodapé, FAQs, páginas de bairros, metadados e JSON-LD alinhados.
- Apresentação da profissional no artigo de ansiedade generalizada alinhada.
- Referências a 38 anos/décadas de experiência clínica substituídas pelo perfil recebido; a trajetória pessoal antiga não é prova de tempo de exercício profissional.
- Textos de bastidor visíveis na home substituídos por orientações ao paciente.
- URLs existentes preservadas. A página e o artigo específicos de adolescentes a partir de 16 anos permanecem com o recorte anterior; “jovens” não foi interpretado como autorização para ampliar a faixa etária infantil.
- Preços, agenda, fotos, analytics e outros projetos fora deste escopo.
- A bio foi fornecida: não voltar a tratá-la como informação ausente. Isso não confirma envio de handoff, fotos, decisões comerciais ou validação de analytics.

## Verificação

- Build Astro concluído: 85 páginas, sitemap gerado.
- A publicação contém apenas este escopo; cinco alterações locais preexistentes de datas de artigos e o documento de setembro não integram o pacote.
- Evidências de navegador, diff e publicação: `reports/elisa-profile-2026-09-14/` no workspace OpenClaw.
