# Nexos — controle financeiro pessoal

Site estático: não precisa de servidor, build ou instalação.

## Recursos financeiros
- Defina um percentual da receita mensal para investimentos; o valor e o saldo são recalculados automaticamente.
- Cadastre despesas fixas recorrentes, que aparecem nos meses seguintes a partir do vencimento.
- Divida despesas variáveis em até 120 parcelas mensais, com valores ajustados para que a soma corresponda ao total informado.
- Edite ou exclua lançamentos pela ação de edição na tabela.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub (ex.: `nexos`).
2. Envie **todo o conteúdo** desta pasta para a raiz do repositório (Add file → Upload files). Inclua o arquivo oculto `.nojekyll`.
3. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e salve.
4. Em 1 a 2 minutos o site abre em `https://SEU-USUARIO.github.io/nexos/`.

## Usar no celular
Abra o endereço no navegador e use **Adicionar à tela inicial** (iPhone: Compartilhar → Adicionar à Tela de Início). O app abre em tela cheia. Sem internet ele abre normalmente, mas o gráfico de rosca precisa de conexão (a biblioteca Chart.js é carregada do cdnjs).

## Seus dados
- Ficam só no navegador de quem usa (`localStorage`). Nada é enviado ao GitHub.
- Cada aparelho e navegador tem seus próprios dados. Para levar para outro aparelho, use Configurações → Gerar backup e depois Restaurar.
- Limpar os dados do navegador apaga tudo: faça backups.
- **Nunca** envie arquivos de backup (.json) para o repositório.
- Evite hospedar outros sites no mesmo endereço `usuario.github.io`: eles compartilhariam o armazenamento do navegador.

## Atualizar
Substitua os arquivos no repositório. Se a versão antiga aparecer, recarregue a página uma ou duas vezes.
