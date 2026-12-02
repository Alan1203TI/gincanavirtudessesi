# Ativação — gincanavirtudessesi

O código já contém a configuração que você enviou. Use este roteiro para ativar os serviços e permitir acesso dos árbitros. Não é necessário ativar faturamento nem Cloud Functions.

## 1. Ativar login

Abra https://console.firebase.google.com/project/gincanavirtudessesi/authentication

- Clique em Começar, se aparecer.
- Em Método de login / Sign-in method, habilite E-mail/senha (não é o link por e-mail).
- Em Configurações > Domínios autorizados, adicione SEU_USUARIO.github.io. Use somente o domínio, sem https:// e sem o nome do repositório. Se houver domínio próprio, inclua-o também.

## 2. Criar Firestore e publicar regras

Abra https://console.firebase.google.com/project/gincanavirtudessesi/firestore

- Se ainda não existe banco, clique Criar banco de dados, selecione a edição Standard, banco padrão (default), modo de produção e escolha a localização.
- Mantenha o plano Spark. Não habilite Cloud Storage nem Functions para este sistema.
- Na aba Regras, substitua o conteúdo pelo arquivo firestore.rules deste pacote e clique Publicar.

Alternativa para publicar as regras pelo Windows: com Node.js instalado, execute PUBLICAR_REGRAS_FIREBASE.bat e faça login com a conta proprietária do projeto. Esse script publica SOMENTE as regras, no projeto gincanavirtudessesi. Ele não cria o banco, contas ou perfis, não publica o site e não altera seu plano.

## 3. Criar quatro contas

Em Authentication > Usuários > Adicionar usuário, crie uma conta para a organização e uma para cada árbitro. Use e-mails e senhas individuais definidos por você. Copie os UIDs gerados. Não coloque senhas no código nem no GitHub.

## 4. Cadastrar perfis no Firestore

Em Firestore > Dados, crie a coleção `access`. Adicione quatro documentos, cada um com ID igual ao UID copiado do Authentication:

| Documento | Campo role (string) | Campo judge (string) | Campo name (string) |
|---|---|---|---|
| UID da organização | admin | não criar | Organização |
| UID do árbitro 1 | judge | arbitro1 | Nome do árbitro 1 |
| UID do árbitro 2 | judge | arbitro2 | Nome do árbitro 2 |
| UID do árbitro 3 | judge | arbitro3 | Nome do árbitro 3 |

Use exatamente os valores minúsculos da tabela nos campos role e judge. Não repita uma posição de árbitro em duas contas.

## 5. Publicar no GitHub

Substitua os arquivos antigos pelos arquivos deste pacote. index.html e config.js devem ficar na raiz da pasta publicada, com app.js, store.js, data.js, styles.css e assets ao lado.

Settings > Pages > Deploy from a branch > main > /(root). Acesse o endereço informado pelo GitHub. Se já havia a versão antiga, faça uma atualização completa da página (Ctrl+F5).

## 6. Inicializar e conferir

1. No site, entre em Organização usando a conta admin.
2. Confira as provas e a soma das arrecadações. Marque a confirmação e clique Salvar regras. Essa ação cria o evento `events/gincana-virtudes-2026`.
3. Entre com uma conta de árbitro diferente em cada tablet. Use sempre o mesmo endereço publicado.
4. Verifique a mensagem AO VIVO, sem erro de regras, e-mail ou perfil.
5. Abra Placar no projetor. As notas reais enviadas pelos árbitros devem aparecer e permanecer após atualizar a página.
6. Não feche um tablet enquanto aparecer Enviando. Aguarde a confirmação da nota salva.

Os testes fictícios devem ocorrer em um projeto separado, para não contaminar as notas reais. Não há botão de apagar as notas. No projeto de ensaio, reutilize o mesmo EVENT_ID e troque apenas firebaseConfig e o projeto CLI.

## Mensagens de ajuda

- `permission-denied`: confira se publicou firestore.rules e se o documento access usa o UID exato.
- `auth/operation-not-allowed`: habilite o provedor E-mail/senha.
- Login recusado: confira se a conta foi criada em Authentication e se a senha está correta.
- Conta sem perfil autorizado: crie/corrija access/UID e saia/entre novamente.
- Primeiro acesso: a organização precisa salvar as regras do evento.
- Carregando/conectando: confirme acesso à internet, inclusive a gstatic.com e serviços Google/Firebase na rede da escola.

Não use regras `allow write: if true`. O arquivo fornecido permite leitura do placar público e escrita autenticada: cada árbitro altera apenas sua posição, com notas inteiras de 1 a 10, enquanto o evento estiver aberto. A organização controla regras, extras, cronômetro e anúncio final.
