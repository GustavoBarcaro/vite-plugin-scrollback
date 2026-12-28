# Scrollback

[![testes](https://github.com/GustavoBarcaro/vite-plugin-scrollback/actions/workflows/testes.yml/badge.svg)](https://github.com/GustavoBarcaro/vite-plugin-scrollback/actions/workflows/testes.yml)

Alt + scroll num componente React e só ele volta no tempo. O resto do app fica como está.

## Instalar

```bash
npm i -D vite-plugin-scrollback
```

```ts
// vite.config.ts
import scrollback from 'vite-plugin-scrollback'
export default defineConfig({ plugins: [scrollback(), react()] })
```

Precisa de Node 22.18+ (ou 24.11+) e Vite 6 ou mais novo. Os testes rodam em Linux, macOS e Windows.

O `scrollback()` vem antes do `react()`. Só funciona em desenvolvimento e não entra no build.

## Usar

| Gesto | O que faz |
|---|---|
| Alt + scroll para cima | volta uma versão |
| Alt + scroll para baixo | avança uma versão |
| Alt + clique | grava essa versão no arquivo |
| Esc | volta para hoje sem gravar |
| Mover o mouse e rolar em outro componente | devolve o anterior para hoje e passa para o novo |

Se o arquivo mudar enquanto você olha uma versão antiga, o plugin não grava por cima: avisa e pede para rolar de novo.

## Como funciona

1. Guarda cada arquivo salvo em `.scrollback/`, que fica fora do git.
2. Encaixa a versão antiga do componente no arquivo de hoje.
3. Se um campo ou prop mudou, aprende a troca pelo histórico e confere com o TypeScript.
4. Compara os números com os que a tela mostrava na época.
5. O que não encaixa é pulado, e a etiqueta diz quantas versões pulou.

## Limites

- React com Vite e código em `src/`. Next.js ainda não.
- Sem TypeScript, a conferência é bem mais fraca.
- CSS em arquivo separado não volta junto.
- Componente que mudou de arquivo perde o histórico anterior.
- O histórico começa quando você instala. Commits antigos não entram.
- `.scrollback/` guarda cópias do seu código, inclusive trechos que você já apagou.

## Licença

MIT
