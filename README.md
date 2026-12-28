# Projeto Saúde

Web app para acompanhar treinos de calistenia e corrida e a ingestão de calorias. É um único arquivo (`index.html`), em HTML, CSS e JavaScript puro, sem instalação nem build.

## Funcionalidades

- Calendário mensal e semanal com status dos treinos
- Programa de calistenia em 4 meses, com registro de séries e notas
- Registro de corrida com cálculo de pace
- Vídeos de execução do canal STRIQfit (YouTube)
- Cronômetro de isometria e descanso, que pode ser recolhido
- Calorias por foto ou descrição, com estimativa pela API do Gemini
- Progresso, bioimpedância e semana de deload
- Modo claro e escuro
- Backup em `.json`

## Como publicar (GitHub Pages)

1. Deixe `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png` e `icon-512.png` na raiz do repositório.
2. Abra **Settings → Pages**.
3. Em **Source**, escolha **Deploy from a branch**, depois `main` e `/ (root)`.
4. Acesse `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Primeiros passos

1. Em **Ajustes**, defina a data de início do programa.
2. Para estimar calorias com IA, crie uma chave em [Google AI Studio](https://aistudio.google.com/apikey) e salve em **Ajustes**.
3. No celular, use **Adicionar à tela inicial** no menu do navegador.

## Dados e privacidade

- Treinos, refeições e chave da API ficam no armazenamento local do navegador. Eles não são sincronizados entre aparelhos.
- Para trocar de aparelho, exporte o backup e importe no outro.
- O código publicado não contém dados pessoais.
- Fotos e descrições enviadas para estimativa vão para o Google. No nível gratuito, podem ser usadas para melhorar os produtos dele.

**Nunca envie ao repositório:** backups `.json`, chaves de API, senhas ou capturas de tela com dados pessoais.

## Limitações

- Instalável como PWA. Após o primeiro acesso, funciona offline, exceto vídeos e estimativa por IA.
- As calorias estimadas são aproximações.

## Próximos passos

- [x] Instalação e uso offline (PWA)
- [ ] Sincronização entre aparelhos
- [ ] Evolução para um aplicativo completo

## Aviso

Este projeto é para uso pessoal e não substitui a orientação de um médico, nutricionista ou profissional de educação física. Os vídeos pertencem aos seus criadores e são exibidos pelo player do YouTube.
