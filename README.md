<div align="center">

# ⚖️ Campos Campos Advogados

**Site institucional do escritório: áreas de atuação, equipe, notícias e formulário de contato que chega por e-mail.**

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?logo=tailwindcss&logoColor=white) ![EmailJS](https://img.shields.io/badge/EmailJS-FF6B6B)

<img src="docs/tela.png" alt="Página inicial do site" width="85%">

</div>

---

## O que tem

- Página inicial com as áreas de atuação: **previdenciário, trabalhista e consumidor**.
- Seções Sobre, Serviços, Equipe e Contato, com menu fixo e rolagem suave.
- **Formulário de contato** que envia a mensagem direto para o e-mail do escritório (EmailJS), com aviso de envio e de erro.
- Botão de **WhatsApp** sempre à mão.
- Janelas de política de privacidade e termos, que fecham com Esc.
- Layout responsivo, pensado para o celular.

## Como rodar

```bash
cp .env.example .env      # preencha com os IDs da sua conta EmailJS
npm install
npm run dev
```

Para publicar: `npm run build` e envie a pasta `dist` (Netlify, Vercel ou qualquer hospedagem estática). Lembre de cadastrar as mesmas variáveis `VITE_EMAILJS_*` no painel da hospedagem.


---

<div align="center"><sub>Feito por <a href="https://github.com/wellogtonf9-prog">Wellington Ferreira</a></sub></div>
