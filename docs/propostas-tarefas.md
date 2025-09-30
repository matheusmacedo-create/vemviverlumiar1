# Tarefas sugeridas

## Corrigir erro ortográfico
- **Contexto:** No documento de estrutura, a frase "Preview dos destaques do weekend" mistura inglês com português, destoando do restante da redação em PT-BR.
- **Ação sugerida:** Atualizar a frase para "Prévia dos destaques do fim de semana" (ou opção equivalente em português) para manter consistência linguística.
- **Arquivo/linha:** `docs/vemviverlumiar_estrutura.md`, linha 82.

## Corrigir bug de funcionalidade
- **Contexto:** O componente `ReviewSection` tenta ordenar reviews recentes convertendo textos como "há 2 meses" em datas, porém a lógica só contempla a palavra singular "mês". Quando o texto traz "meses", o cálculo cai no caso padrão e considera a avaliação como se fosse atual, enviesando a ordenação.
- **Ação sugerida:** Ajustar a lógica de parsing para tratar tanto "mês" quanto "meses" (e outros intervalos plurais), ou idealmente substituir por timestamps reais.
- **Arquivo/linha:** `src/components/ReviewSection.tsx`, linhas 75-93.

## Corrigir discrepância em comentário/documentação
- **Contexto:** O rodapé reutilizado em páginas de artigo exibe a mensagem "Descubra Nova Friburgo", enquanto toda a identidade do projeto usa a marca "Vem Viver Lumiar". Essa inconsistência pode confundir usuários e prejudicar a coerência de marca.
- **Ação sugerida:** Atualizar o texto do rodapé para utilizar "Vem Viver Lumiar" (e ajustar demais menções relacionadas) ou padronizar conforme guia de estilo.
- **Arquivo/linha:** `src/components/Footer.tsx`, linhas 4-28.

## Melhorar cobertura de testes
- **Contexto:** A função utilitária `cn` centraliza a composição de classes Tailwind usando `clsx` e `tailwind-merge`, mas não possui testes automatizados que garantam sua saída correta em casos de conflito de classes.
- **Ação sugerida:** Criar testes (ex.: com Vitest) que validem a mesclagem e a remoção de classes conflitantes, assegurando estabilidade ao utilizar o helper em novos componentes.
- **Arquivo/linha:** `src/lib/utils.ts`, linhas 1-6.
