# RunIt - Planejador de Rota de Corrida

RunIt é uma aplicação web interativa para o planejamento de rotas de corrida. Usuários podem clicar em um mapa para criar um percurso, visualizar a distância total em tempo real e explorar a rota finalizada em um mapa de satélite.

## ✨ Funcionalidades

- **Planejamento Interativo:** Crie rotas simplesmente clicando no mapa.
- **Cálculo de Distância:** Veja a distância total do seu percurso ser calculada em tempo real.
- **Controles de Edição:** Desfaça o último ponto ou limpe a rota a qualquer momento.
- **Busca de Endereço:** Inicie seu planejamento a partir de um endereço específico.
- **Resumo do Percurso:** Ao finalizar, explore sua rota em um mapa de satélite interativo.
- **Design Responsivo:** Use a aplicação confortavelmente no seu computador ou celular.

## 🛠️ Tecnologias Utilizadas

- **Frontend:** [Nuxt 3](https://nuxt.com/) (com Vue 3)
- **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Mapas:** [Google Maps Platform](https://developers.google.com/maps) (Maps JavaScript API, Directions API, Places API)

## 🚀 Como Rodar o Projeto

Siga os passos abaixo para executar o projeto localmente.

### 1. Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/)

### 2. Instalação

Clone o repositório e instale as dependências:

```bash
npm install
```

### 3. Configuração do Ambiente

Você precisará de uma chave de API da Google Maps Platform.

1.  Abra o arquivo `.env` e adicione sua chave de API do Google Maps:

    ```
    NUXT_PUBLIC_GOOGLE_MAPS_API_KEY=SUA_CHAVE_DE_API_AQUI
    ```

    > **Importante:** Sua chave de API precisa ter as seguintes APIs ativadas no seu projeto do Google Cloud: **Maps JavaScript API**, **Directions API**, e **Places API**.

### 2. Executando a Aplicação

```bash
npm run dev
```