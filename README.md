# Calculadora Vue

Calculadora aritmética feita com **Vue 3** e **Vite** para o curso Full Stack Designer da EBAC.

- Dois campos numéricos e um `select` com a operação (soma, subtração, multiplicação e divisão).
- O resultado é uma propriedade `computed`: muda na hora em que um campo é alterado, sem botão.
- Os campos usam `v-model`, e as opções do `select` são geradas com `v-for`.
- Divisão por zero e campos vazios mostram um aviso em vez de um resultado errado.

## Como rodar

```bash
npm install
npm run dev     # ambiente de desenvolvimento
npm run build   # gera a versão final na pasta dist
```

A cada push na `main`, o GitHub Actions gera o build e publica no GitHub Pages.
