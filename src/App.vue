<script setup>
import { ref, computed } from 'vue'

const numeroA = ref(10)
const numeroB = ref(5)
const operacao = ref('soma')

const operacoes = {
  soma: { simbolo: '+', nome: 'Soma' },
  subtracao: { simbolo: '−', nome: 'Subtração' },
  multiplicacao: { simbolo: '×', nome: 'Multiplicação' },
  divisao: { simbolo: '÷', nome: 'Divisão' }
}

// computed: recalcula sozinho sempre que um dos campos muda, sem precisar de botão
const resultado = computed(() => {
  const a = Number(numeroA.value)
  const b = Number(numeroB.value)

  if (numeroA.value === '' || numeroB.value === '') {
    return 'Preencha os dois números'
  }

  switch (operacao.value) {
    case 'soma':
      return formata(a + b)
    case 'subtracao':
      return formata(a - b)
    case 'multiplicacao':
      return formata(a * b)
    case 'divisao':
      return b === 0 ? 'Não dá para dividir por zero' : formata(a / b)
    default:
      return ''
  }
})

function formata(valor) {
  // até 4 casas decimais, com vírgula
  return valor.toLocaleString('pt-BR', { maximumFractionDigits: 4 })
}
</script>

<template>
  <main class="calculadora">
    <h1 class="calculadora__titulo">Calculadora</h1>
    <p class="calculadora__subtitulo">O resultado muda enquanto você digita.</p>

    <div class="calculadora__campos">
      <label class="campo">
        <span>Primeiro número</span>
        <input v-model="numeroA" type="number" step="any" />
      </label>

      <label class="campo campo--operacao">
        <span>Operação</span>
        <select v-model="operacao">
          <option v-for="(op, chave) in operacoes" :key="chave" :value="chave">
            {{ op.simbolo }} {{ op.nome }}
          </option>
        </select>
      </label>

      <label class="campo">
        <span>Segundo número</span>
        <input v-model="numeroB" type="number" step="any" />
      </label>
    </div>

    <output class="calculadora__resultado" aria-live="polite">
      <small>{{ numeroA || 0 }} {{ operacoes[operacao].simbolo }} {{ numeroB || 0 }} =</small>
      <strong>{{ resultado }}</strong>
    </output>
  </main>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 24px;
  font-family: Arial, Helvetica, sans-serif;
  background-color: #1e272e;
}

.calculadora {
  width: 100%;
  max-width: 560px;
  padding: 32px;
  border-radius: 24px;
  background-color: #ffffff;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
}

.calculadora__titulo {
  color: #1e272e;
  font-size: 28px;
}

.calculadora__subtitulo {
  margin: 4px 0 24px;
  color: #6b7280;
}

.calculadora__campos {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 560px) {
  .calculadora__campos {
    grid-template-columns: 1fr auto 1fr;
    align-items: end;
  }
}

.campo {
  display: grid;
  gap: 6px;
  font-size: 14px;
  font-weight: bold;
  color: #374151;
}

.campo input,
.campo select {
  width: 100%;
  padding: 12px 14px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 18px;
  background-color: #ffffff;
}

.campo input:focus,
.campo select:focus {
  outline: none;
  border-color: #44bd32;
}

.calculadora__resultado {
  display: block;
  margin-top: 24px;
  padding: 20px;
  border-radius: 16px;
  background-color: #f0fbef;
  text-align: center;
}

.calculadora__resultado small {
  display: block;
  color: #6b7280;
  font-size: 16px;
}

.calculadora__resultado strong {
  display: block;
  margin-top: 4px;
  color: #2d7a22;
  font-size: 40px;
  word-break: break-all;
}
</style>
