# Sistema Financeiro Pessoal (SFP)

Aplicativo de finanças pessoais integrado com **Supabase** e pronto para **Vercel**.

## 🚀 Configuração do Supabase

Siga os passos abaixo para preparar seu banco de dados:

1.  **Crie um projeto**: No painel do [Supabase](https://supabase.com/).
2.  **Rode o SQL**: Vá em `SQL Editor` e cole o conteúdo do arquivo `supabase/schema.sql`. Isso criará todas as tabelas e políticas de segurança (RLS).
3.  **Variáveis de Ambiente**: Copie as chaves `Project URL` e `Anon Key` das configurações do projeto (`Settings > API`).
4.  **Arquivo .env**: Crie um arquivo `.env` na raiz do projeto com os valores:
    ```env
    VITE_SUPABASE_URL=seu_url_aqui
    VITE_SUPABASE_ANON_KEY=sua_chave_anon_aqui
    ```

## 📦 Implantação na Vercel

1.  **Conecte seu repositório**: No painel da Vercel.
2.  **Configurações de Build**:
    - **Build Command**: `npm run build`
    - **Output Directory**: `dist`
3.  **Environment Variables**: Adicione as mesmas variáveis do `.env` (`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`) nas configurações do projeto na Vercel.
4.  **Deploy**: Clique em Deploy e pronto!

## 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento
npm run dev
```

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
