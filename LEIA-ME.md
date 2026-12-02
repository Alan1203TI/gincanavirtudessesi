# Gincana das Virtudes — SESI Dom Bosco | Firebase v1.1

Pacote para GitHub Pages. HTML, CSS e JavaScript, sem compilação. Imagens dos sete personagens oficiais incluídas na pasta assets.

## Situação desta entrega

- Configuração Web vinculada ao projeto **gincanavirtudessesi**, com Authentication e Firestore.
- O modo de demonstração está desativado; não importa nem mistura dados locais de testes anteriores.
- Site continua destinado ao GitHub Pages. Não usa Cloud Functions, Cloud Storage nem Analytics. Não requer migração para Blaze.
- As credenciais administrativas não foram fornecidas. A ativação de serviços, publicação das regras e criação dos perfis no console devem seguir INICIAR_FIREBASE.md.
- Não houve publicação nem teste conectado no projeto real nesta entrega. Os nove testes de lógica passaram; não foi feita verificação visual em navegador.
- As 21 provas da tabela do Word permanecem selecionadas, com até 630 pontos por equipe, aguardando confirmação da organização. Arrecadações começam fora do ranking.

## Publicar no GitHub Pages

1. Extraia o ZIP.
2. Envie o CONTEÚDO da pasta gincana-virtudes para a raiz de um repositório GitHub (index.html deve ficar na raiz, junto de app.js, etc.). Inclua assets.
3. No repositório, abra Settings > Pages > Build and deployment.
4. Escolha Deploy from a branch, branch main, pasta /(root), e salve.
5. Aguarde a publicação e abra o endereço mostrado pelo GitHub.

Não é necessário npm install nem build. O arquivo .nojekyll deve ser mantido. Os caminhos relativos funcionam também em github.io/nome-do-repositorio/.

## Conectar tablets com Firebase Spark

A configuração já está preenchida em config.js. O projeto padrão da CLI também está definido em .firebaserc como gincanavirtudessesi.

Siga **INICIAR_FIREBASE.md** para ativar E-mail/senha, criar o Firestore, publicar as regras e cadastrar a organização e os três árbitros. Não é necessário copiar o firebaseConfig novamente.

As notas são gravadas em documentos distintos por equipe/prova/árbitro, evitando que um tablet sobrescreva a nota de outro. O mesmo árbitro pode corrigir a própria nota; a nota anterior é substituída no placar. O histórico de envios pelo aplicativo é mantido em audit.

## Telas

- #placar: ranking parcial, progresso e tabela por prova/equipe, CSV.
- #provas: todas as provas selecionadas e notas recebidas.
- #arbitro: painel de notas 1–10, prova por prova, com confirmação de salvamento.
- #gestao: regras, destaque da prova, encerramento, extras e exportações.
- #cronometro: aba independente com números grandes, tela cheia, pausa, retomada e som opcional.
- #final: aba independente, suspense de 3–30 segundos e anúncio temático.

Em Firebase, o login permanece disponível entre abas do mesmo navegador. No modo de demonstração, cada aba precisa selecionar seu perfil. A demonstração sincroniza dados apenas entre abas da mesma origem e navegador.

## Antes da gincana de 03/12/2026

1. Decida a divergência: texto do Word = 150/jurado e 450/equipe; tabela = 21 × 10 = 210/jurado e 630/equipe. Para máximo 450, selecione exatamente 15 provas no painel.
2. A tabela do Word inclui Torcida e Passa ou repassa; contextualização usa 10 em cada parte. A planilha usa 5 em foto/vídeo e impacto e não contém aquelas duas provas. A implementação inicial segue a tabela do Word, pendente de confirmação.
3. Arrecadações: nenhum valor da planilha foi adicionado automaticamente. Consulte ARRECADACOES_REFERENCIA.csv e confira com a organização. O painel recebe totais manuais, não calcula produtos ou cestas automaticamente.
4. Abra o site nos três tablets, notebook e projetor. Use as três contas e confirme que as notas chegam ao placar. Confirme a persistência após atualizar a página.
5. Não use o evento real para preencher notas fictícias: não há botão de apagar registros. Faça o ensaio em um projeto Firebase separado com as mesmas regras, ou no modo de demonstração local.
6. No projetor, abra Cronômetro em outra aba, entre como organização (se necessário), defina o tempo e clique Definir. Use Tela cheia e Ativar som; navegadores exigem clique para liberar áudio. Defina o título pela lista de provas.
7. Confira os relógios dos dispositivos com ajuste automático; o timer usa o horário do dispositivo e o instante final compartilhado.
8. Ao final, confira 441/441 notas se usar as 21 provas. Exporte CSV e backup JSON. Encerre avaliações.
9. Abra Grande final, escolha o suspense e comece o anúncio. A revelação fica bloqueada enquanto faltarem notas, confirmação de regras ou encerramento.
10. Empates são exibidos como empate. Nenhum desempate é inventado, pois não foi definido nos documentos. A organização decide o critério; reabra avaliações apenas se for preciso corrigir notas legitimamente.

## Internet e recuperação

- O site não é um aplicativo offline completo. Os módulos Firebase e fontes usam internet; as fontes têm alternativas locais e os personagens estão no pacote.
- Ao perder internet, aguarde a reconexão. Não considere uma nota enviada até aparecer a confirmação de salvamento. Não feche a aba enquanto houver envio em andamento.
- Backup JSON e CSV permitem conferência externa. Não há importação automática de backup nesta versão.
- A leitura do placar e das notas é pública. A escrita exige conta com perfil autorizado. Não cadastre dados pessoais de alunos.
- Não há senha padrão, credencial embutida nem criação de usuários pelo site.

## Validação técnica

Se tiver Node.js: `npm test`. Testes incluem máximo de pontos, notas faltantes, correções, empates, extras, provas desativadas, validação 1–10 e cronômetro. A integração e as regras Firebase precisam ser verificadas no projeto real antes do evento. Os testes locais não substituem essa verificação.

## Créditos

Personagens oficiais Rede SESI de Virtudes / FIEMG, obtidos na página indicada pelo solicitante:
https://www.fiemg.com.br/area-de-interesse/educacao/rede-sesi-de-virtudes/

Gentileza — Gentilene; Gratidão — Gratidoso; Honestidade — Honestícia; Humildade — Humildoso; Justiça — Justissauro; Respeito — Respeitor; Solidariedade — Solidari.

Documentação de publicação: https://docs.github.com/pt/pages/getting-started-with-github-pages/creating-a-github-pages-site
Documentação de sincronização: https://firebase.google.com/docs/firestore/query-data/listen
