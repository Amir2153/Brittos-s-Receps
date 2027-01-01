# Pilares (app Receitas)

App de receitas e alimentação da família, usado no celular e no PC. O repositório é **público**.

## O que o app faz
- **Hoje:** diário do que cada pessoa comeu.
- **Planejar:** semana, preparos, compras e Despensa.
- **Adicionar:** receita, alimento, produto ou refeição salva.
- **Receitas:** cartões com variações, quantidades ajustáveis, nutrição e Modo Cozinhar.
- **Saúde:** metas, sono, treinos e resumo.

## Tecnologias
- HTML, CSS e JavaScript puros, sem framework. Instala no celular e abre sem internet (PWA, `sw.js`).
- Dados no próprio aparelho (`localStorage`), sincronizados entre os celulares pelo Firebase Realtime Database.
- Publicado pelo GitHub Pages: https://github.com/Amir2153/Pilares
- Node.js só para montar a versão publicada (`build.mjs`, com `terser` e `csso`).

## Onde está cada coisa
**O PC não é necessário:** dá para editar, montar, testar e publicar só pela nuvem. A pasta do PC é uma cópia opcional deste repositório; antes de usá-la, rodar `git pull`.

Nos arquivos do projeto no Claude (nuvem), em `/mnt/project-files/app/`:
- `v5.0-fonte/`: a **fonte**, única pasta que se edita. O nome é antigo, mas o conteúdo é o da versão mais recente.
  - `index.html`: base do app, estilos e número da versão (`VERSION`).
  - `v40.js` a `v68.js`, `plan.js`, `diario.js` e `cats.js`: funções. A ordem dos `<script src>` no `index.html` importa.
  - `recipe-*.js`: receitas, na ordem de `recipes.json`.
  - `fotos/`: fotos das receitas.
- `v6.8.4/`: a versão pronta para publicar, **gerada**. Nunca editar `app.js`, `receitas.js` ou `app.css` à mão.

Este repositório guarda só o app pronto. A fonte fica também no repositório privado `Pilares-Familiares`; a cada versão, atualizar os dois lugares.

## Como rodar
Na nuvem ou no PC, dentro de uma cópia da pasta da fonte:

```
npm i --no-save terser@5 csso@5
node build.mjs . ../saida
cd ../saida
python -m http.server 8000
```

Abra http://localhost:8000. Abrir o `index.html` com dois cliques não funciona: o app precisa de um servidor.

## Regras
1. **Nenhuma versão nova sem comando explícito do dono**, nem para corrigir erro. Pode sugerir que está na hora.
   **Mudanças e publicação:** anotar cada pedido em `mudanças.md`, sem construir, e informar a contagem. Quando o dono do app mandar subir a atualização, fazer tudo sem perguntar de novo: construir, testar, corrigir os erros, enviar ao GitHub, conferir no ar e corrigir o que falhar. Se um erro não tiver correção ou houver risco de perder dados, não publicar e avisar. No fim, listar na conversa as mudanças que subiram, tirá-las de `mudanças.md` e registrá-las no `STATUS.md`.
   **Número da versão:** quando sobe só receita, muda o último número (6.8.3, 6.8.4, 6.8.5, sem limite). O número do meio (6.9) só muda quando somarem 10 mudanças do aplicativo. A contagem fica no `STATUS.md`.
2. Não enviar nada ao GitHub sem ele pedir. Mandar subir a atualização já é o pedido.
3. Não pôr no repositório dados pessoais ou de saúde da família, nem o código da família. O código do app não cita nomes: usa as pessoas cadastradas no aparelho.
4. Dado novo a sincronizar usa chave começando com `receitas.` ou fica dentro de `D`. As versões novas devem manter os dados já salvos.
5. Um cartão por prato: receitas parecidas viram variações do mesmo cartão.
6. O ingrediente tem o mesmo nome na receita, na lista e na Despensa. "Cozido" ou "ralado" só aparece no preparo.
7. Não redesenhar a tela quando só a altura muda: o teclado do Android fecha.
8. Antes de entregar, testar em celular (320 a 390 px) e PC (1440 px), sem internet e com dados da versão anterior.
9. Responder em português simples.
10. Um chat por tarefa. Ao começar, ler o `STATUS.md`; ao terminar, atualizá-lo.
