# Fit Life IA ⚡

Aplicativo inteligente de treino, nutrição adaptativa e alta performance física com suporte a PWA e integração Supabase.

## 🚀 Tecnologias

- **Framework:** Next.js 16 (App Router + Turbopack)
- **Linguagem:** TypeScript 5.9
- **Estilização:** Tailwind CSS v4 + Stitch Design System (Dark Mode com foco em Esmeralda Elétrico `#4edea3` e Índigo `#c0c1ff`)
- **Autenticação & Backend:** Supabase Auth (E-mail/Senha + Google OAuth) & PostgreSQL
- **PWA:** Suporte a Progressive Web App (instalável no Android, iOS e Desktop)
- **Testes:** Vitest

## 📋 Funcionalidades Principais

1. **Autenticação Completa:**
   - Cadastro com Nome, Sobrenome, Telefone mascarado, E-mail, Senha e confirmação com botão de visualização (olhinho).
   - Login social com Google OAuth e persistência de sessão inteligente.

2. **Questionário de Onboarding (9 Passos):**
   - Coleta biométrica (sexo, idade, peso, altura).
   - Cálculo automático de Taxa Metabólica Basal (TMB), TDEE e déficit/superávit calórico via fórmula Mifflin-St Jeor.
   - Seleção de rotina de treino flexível (quaisquer dias da semana).
   - Escolha da data de início personalizada.

3. **Dashboard & Treinamento:**
   - Protocolo de hidratação individualizado por peso corporal ($40\text{ml/kg}$).
   - Checklist diário de suplementação (Creatina, Whey Protein, Multivitamínico + Ômega 3).
   - Divisão e fichas de exercícios completas com controle de RIR (repetições na reserva) e cadência de alta performance.

4. **Nutrição & Substituição Inteligente de Alimentos:**
   - Acompanhamento de metas de calorias, proteínas, carboidratos e gorduras.
   - Ferramenta de equivalência nutricional para troca rápida de alimentos sem perder o planejamento dos macros.

5. **Perfil & Identidade Visual:**
   - Upload de foto de perfil customizada com otimização automática.
   - Ícone e identidade visual exclusiva Fit Life IA.

## 🛠️ Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/LucasCarvalho0/fit-life-IA.git
   cd fit-life-IA
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure o arquivo `.env.local` a partir do `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
   Preencha as variáveis do Supabase e `GROQ_API_KEY`. Crie a chave da Groq em [console.groq.com](https://console.groq.com/) e mantenha-a somente no `.env.local` (ela não deve começar com `NEXT_PUBLIC_`). O modelo padrão é `openai/gpt-oss-120b`.

4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
   Acesse [http://localhost:3000](http://localhost:3000).

5. Para rodar os testes:
   ```bash
   npm test
   ```

6. Para compilar a versão de produção:
   ```bash
   npm run build
   ```

## Coach FitLife

O coach usa a API da Groq com o modelo `openai/gpt-oss-120b`. A chave fica no servidor Next.js, e a rota `/api/coach` exige uma sessão autenticada do Supabase. A tela `/coach` recebe o perfil do onboarding e as refeições marcadas como consumidas no diário local deste navegador.

O plano gratuito da Groq tem limites de uso que podem mudar. Consulte os [limites atuais](https://console.groq.com/docs/rate-limits). Para trocar o modelo, defina `GROQ_MODEL` no `.env.local`.

## Correção de cabeçalhos grandes no Vercel

O perfil completo do onboarding não deve ser salvo em `user_metadata`, pois esses dados aumentam o JWT e os cookies de autenticação. Para contas criadas antes dessa correção, rode `04_limpar_perfil_auth_metadata.sql` no SQL Editor do Supabase uma vez e peça ao aluno para apagar os dados do site `fit-life-ia.vercel.app` no navegador antes de entrar novamente.
