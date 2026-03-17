# 🎯 Força Brasil - E-Commerce

Projeto Front-end de uma loja virtual especializada em artigos militares, camping e equipamentos táticos.
A "Força Brasil" traz um design focado em autoridade, resistência e profissionalismo.

## 🛡️ Características do Projeto

* **Design Tático e Responsivo:** Construído com um layout focado em mobile primeiro, mas perfeitamente adaptado para desktop.
* **Identidade Visual Sólida:** Uso inteligente do espaço (Clean) combinando o Verde Oliva com o Vermelho Escarlate nos pontos de ação imediata.
* **Componentes Chave:**
  * **Vitrine e Catálogo Dinâmico:** Com filtros pensados no nicho (Camuflagem, Tipo de Material).
  * **Doutrina:** Seção de blog para engajar e criar comunidade repassando conteúdo táctil e tático.
  * **Login e Carrinho:** Fluxos limpos focando na segurança que o cliente exige.
  * **Localizador de Lojas:** Preparado para integrar mapa para aproximar a ponte virtual-física.
  * **Dashboard Admin:** Painel completo para gerenciamento de estoque e cadastro de itens, restrito à gerência.
* **SEO & Acessibilidade:** Estruturas preparadas para otimização de busca "equipamento militar", "artigos táticos".

## 🛠️ Tecnologias Utilizadas

* **React 18** com **Vite** para desenvolvimento ultra-rápido.
* **React Router Dom** para SPA e controle de rotas fluído.
* **Lucide React** para iconografia limpa e escalonável.
* **Vanilla CSS** mantendo o peso mínimo de requisições e a maior customização com flexbox e CSS variables globais.

## 🚀 Como Executar Localmente

Siga os passos abaixo para rodar o projeto na sua máquina:

1. **Clone o repositório** e entre na pasta:
   ```bash
   cd ForçaBrasil
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. Abra [http://localhost:5173](http://localhost:5173) em seu navegador.

## 📁 Estrutura de Rotas

* `/` - Home Page (Hero, Destaques)
* `/catalogo` - Lista de Produtos com Filtros
* `/doutrina` - Blog de Táticas e Especialidades
* `/localizador` - Unidades Físicas
* `/carrinho` - Carrinho de Compras
* `/login` - Autenticação / Cadastro
* `/admin` - Painel de Controle de Estoque
