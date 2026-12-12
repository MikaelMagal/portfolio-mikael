# mikael.dev — Portfólio

Portfólio pessoal de **Mikael Vieira Magalhães**, desenvolvedor backend (PHP · Moodle · Node.js · Python).

🔗 **No ar:** https://portfolio-mikael-nu.vercel.app

## O que tem no site
- Resumo profissional, experiência (Café EAD e ArcelorMittal) e projetos
- Skills agrupadas por área
- Versão em **português e inglês** (botão PT/EN, a escolha fica salva no navegador)
- Botão para baixar o currículo em PDF (PT e EN)
- Imagem de pré-visualização (Open Graph) para links no LinkedIn e WhatsApp

## Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · deploy na Vercel

## Rodando localmente
```bash
npm install
npm run dev
# http://localhost:3000
```

## Estrutura
```
app/
  components/   # Header, Hero, Experience, Projects, Skills, Footer
  data/         # projetos e contatos
  i18n/         # textos PT/EN e o provider de idioma
public/cv/      # currículos em PDF
```
