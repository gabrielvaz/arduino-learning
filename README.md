# Arduino Maker Lab 🚀

Uma plataforma interativa de aprendizado de Arduino projetada para pais e filhos aprenderem eletrônica e programação juntos.

![Arduino Maker Lab](/assets/dashboard-preview.png)

## 🌟 Funcionalidades

- **Trilha de Aprendizado**: 12 projetos progressivos, do piscar um LED até robótica básica.
- **Sistema de Gamificação**: Níveis, progresso e conquistas para manter a motivação.
- **Guias Visuais**: Instruções passo a passo com diagramas de montagem claros.
- **Editor de Código Integrado**: Área "Hackeável" para modificar e copiar código C++ diretamente no navegador.
- **Integração com Vídeo**: Tutoriais em vídeo embutidos para cada projeto.
- **Inventário Digital**: Gerenciamento de peças para saber o que você tem em mãos.

## 🛠️ Tecnologias

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/)
- **Componentes**: [shadcn/ui](https://ui.shadcn.com/)
- **Ícones**: [Lucide React](https://lucide.dev/)
- **Markdown**: Renderização de conteúdo rica com `react-markdown`.

## 🚀 Como Rodar Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/gabrielvaz/arduino-learning.git
   cd arduino-learning
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   # ou
   pnpm install
   ```

3. **Rode o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Acesse:** Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📦 Deploy

Este projeto é otimizado para deploy na [Vercel](https://vercel.com).

1. Faça um Fork ou Push deste repositório para o seu GitHub.
2. Crie um novo projeto na Vercel e importe o repositório.
3. As configurações padrões do Next.js devem funcionar automaticamente.
4. Clique em **Deploy**.

## 📚 Estrutura do Projeto

- `/app`: Páginas e rotas da aplicação.
- `/components`: Componentes React reutilizáveis (UI, Editor, Player).
- `/content`: Arquivos Markdown com o conteúdo das aulas e projetos.
- `/lib`: Utilitários e lógica de negócio (Gerenciamento de progresso, dados).
- `/public`: Ativos estáticos (Imagens, SVGs).

## 🤝 Contribuição

Sinta-se à livre para abrir issues ou enviar Pull Requests com melhorias para o conteúdo ou para a plataforma!

## 📄 Licença

Este projeto está sob a licença MIT.
