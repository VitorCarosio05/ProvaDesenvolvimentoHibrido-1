# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Vitor Carosio
- Matricula: 1250118623

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

Obs.: o arquivo `src/services/firebaseConfig.js` nao esta no repositorio (esta no `.gitignore`).
Para rodar, crie esse arquivo com as credenciais do seu projeto Firebase, exportando `firebaseConfig`.

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |
|---|---|---|
| App.js | Importava `./src/screens/ProdutoScreen`, arquivo que nao existe (o arquivo real e `DetalheScreen.js`), o que gerava erro de modulo nao encontrado | Troquei o import e a rota `Detalhe` para usar `DetalheScreen` |
| App.js | O `FavoritosProvider` nao envolvia o app, entao `useFavoritos()` retornava `null` e a tela de lista quebrava ao desestruturar `favoritos` e `alternarFavorito` | Envolvi o `NavigationContainer` com o `FavoritosProvider`; com isso os favoritos tambem sao salvos e carregados do AsyncStorage e continuam depois de fechar e abrir o app |
| src/screens/ListaScreen.js | A navegacao enviava o parametro `{ id: item.id }`, mas a `DetalheScreen` le `route.params.produtoId`, entao o detalhe nao carregava o produto tocado | Passei a navegar com `{ produtoId: item.id }` |

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase: provadesenvolvimentohibr-da337

A colecao `avaliacoes` do Cloud Firestore tem documentos com os campos `produtoId` (numero),
`nota` (numero de 1 a 5) e `comentario` (texto). A tela de detalhe busca as avaliacoes por
`produtoId` em `src/services/avaliacoes.js` e mostra todas as avaliacoes do produto aberto
(ha pelo menos 2 avaliacoes cadastradas para o mesmo produto).

## Questao 3 - Credenciais fora do GitHub

- A configuracao do Firebase foi movida para `src/services/firebaseConfig.js`, importado por `src/services/firebase.js`.
- O arquivo foi adicionado ao `.gitignore` e nunca foi enviado ao repositorio nem ao historico de commits.
- O arquivo `firebaseConfig.js` foi anexado na entrega do Teams, junto com o link do repositorio.

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| src/screens/DetalheScreen.js | O `setInterval` que atualiza o preco nunca era limpo; cada visita ao detalhe criava um novo timer, e o print mostra grupos de GETs repetidos em `/products/1` | Vazamento de memoria, trafego e consumo de API crescentes, e tentativa de atualizar estado de tela desmontada | Guardei o timer e chamei `clearInterval` no retorno do `useEffect`, com uma flag para nao atualizar estado apos desmontar |
| src/services/sessao.js | O token da sessao era gravado em texto puro no `AsyncStorage`, que no navegador e o Local Storage (visivel no DevTools) | Qualquer script da pagina (por exemplo, via XSS) ou pessoa com acesso ao aparelho le o token e sequestra a sessao | No celular passei a usar `expo-secure-store`; no navegador o token fica so em memoria e nao e gravado no Local Storage |

## Questao 5 - Carregando e erro na lista

- `src/api.js`: as funcoes passaram a verificar `resposta.ok` e lancar erro quando a API falha.
- `src/screens/ListaScreen.js`: mostra "Carregando..." durante a busca e, se nao houver internet, uma mensagem de erro com o botao "Tentar novamente".