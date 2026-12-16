# Campo360 — App

Aplicativo mobile do **Campo360**, para pequenos produtores rurais gerenciarem a propriedade pelo celular: plantações, rebanho, produção, maquinário e clima, tudo em um só lugar.

Feito em React Native com Expo, consome a API do projeto ([campo360-back_end](https://github.com/Campo360/campo360-back_end)).

Projeto desenvolvido como Trabalho de Conclusão de Curso (TCC).

## Funcionalidades

O app é organizado em seis abas:

| Aba | O que o produtor faz |
| --- | --- |
| **Página Inicial** | Vê o resumo da propriedade: culturas ativas e próximas colheitas, animais prontos ou próximos do abate, ovos do dia, máquinas em manutenção e a agenda de atividades. |
| **Agricultura** | Cadastra culturas (grãos, hortaliças, fruticultura), acompanha o ciclo até a colheita, registra perdas e consulta o histórico de colheitas. |
| **Pecuária** | Cadastra animais com foto, registra peso, vacinas, produção de leite e de ovos, acompanha a estimativa de abate e consulta os históricos. |
| **Clima** | Vê o tempo atual e a previsão dos próximos 7 dias para a localização da fazenda. |
| **Maquinários** | Cadastra máquinas com foto, registra uso e agenda manutenções. |
| **Perfil** | Edita os dados e a foto, define preferências de notificação e acessa os termos de uso e a política de privacidade. |

**Conta**
- Cadastro com tipo de perfil (agricultor, pecuarista ou agropecuarista) e localização da fazenda.
- Login com sessão salva no aparelho.
- Recuperação de senha por e-mail. A tela de nova senha também abre por deep link (`campo360://reset-password?token=...`).

## Stack

| Camada | Tecnologia |
| --- | --- |
| Base | React Native 0.81 + Expo SDK 54 (nova arquitetura) |
| Linguagem | TypeScript |
| Navegação | React Navigation (stack nativa + abas inferiores) |
| Dados do servidor | TanStack Query |
| Formulários | React Hook Form + Yup |
| Sessão e preferências | AsyncStorage |
| Imagens | Expo Image Picker |
| Ícones | SVG (`react-native-svg` + `react-native-svg-transformer`) |
| Feedback | React Native Toast Message |
| Clima | API pública [Open-Meteo](https://open-meteo.com/) |
| Build | EAS Build |

## Como funciona por dentro

- **Cliente HTTP próprio** (`src/services/api.ts`) sobre `fetch`: envia o token de acesso, adiciona um `Idempotency-Key` em requisições de escrita (para que um reenvio não crie registros duplicados) e tenta de novo automaticamente em caso de falha de rede.
- **Sessão** (`src/context/AuthContext`): o token e o usuário ficam salvos no AsyncStorage e são restaurados ao abrir o app. Na abertura, o app também faz uma requisição leve para "acordar" a API antes do login.
- **Cache de dados** com TanStack Query: cada tela usa um hook próprio (`useAnimais`, `useCulturas`, `useClima`...), e a previsão do tempo fica em cache por 30 minutos.
- **Validação de formulários** com esquemas Yup em `src/schemas`.

```
App.tsx              # navegação, deep links e providers
src/
├── components/      # componentes reutilizáveis (cabeçalhos, inputs, botões, abas)
├── context/         # sessão do usuário (AuthContext)
├── hooks/           # hooks globais (preferências, atualização)
├── pages/           # uma pasta por área do app
│   ├── login/       # login, cadastro, localização da fazenda, recuperação de senha
│   ├── painelGeral/ # página inicial e agenda
│   ├── agricultura/
│   ├── pecuaria/
│   ├── clima/
│   ├── maquinarios/
│   └── perfil/
├── schemas/         # validação dos formulários (Yup)
├── services/        # cliente HTTP
├── styles/          # cores e fontes
└── utils/           # formatadores e seleção de imagem
assets/              # ícones SVG, imagens e logo
```

Os imports usam os atalhos `@/` (para `src/`), `@icons/` e `@assets/`.

## Como rodar localmente

**Pré-requisitos:** Node.js, o app [Expo Go](https://expo.dev/go) no celular (ou um emulador Android/iOS) e a [API](https://github.com/Campo360/campo360-back_end) rodando.

```bash
# 1. Instalar as dependências
npm install

# 2. Criar o arquivo .env na raiz do projeto (veja abaixo)

# 3. Iniciar o Expo
npm start
```

Depois, leia o QR Code com o Expo Go ou pressione `a` (Android) ou `i` (iOS) no terminal para abrir no emulador.

### Variáveis de ambiente

Crie um arquivo `.env` na raiz:

```env
EXPO_PUBLIC_API_BASE_URL=http://SEU_IP_LOCAL:3333/api/v1
EXPO_PUBLIC_APP_URL=campo360://
```

| Variável | Descrição |
| --- | --- |
| `EXPO_PUBLIC_API_BASE_URL` | Endereço da API, já com o prefixo `/api/v1`. |
| `EXPO_PUBLIC_APP_URL` | Prefixo de deep link usado no link de redefinição de senha. |

No celular, use o **IP da sua máquina na rede local** em vez de `localhost`, porque `localhost` no aparelho aponta para o próprio celular.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm start` | Inicia o servidor do Expo |
| `npm run android` | Compila e abre no Android |
| `npm run ios` | Compila e abre no iOS |
| `npm run web` | Abre a versão web |

## Build

Os builds são feitos com o [EAS Build](https://docs.expo.dev/build/introduction/). Os perfis estão em `eas.json`:

| Perfil | Uso |
| --- | --- |
| `development` | Development client para testes internos |
| `preview` | APK para distribuição interna, já apontando para a API de produção |
| `production` | Build de loja, com versão incrementada automaticamente |

```bash
npx eas build --profile preview --platform android
```

## Projetos relacionados

- [campo360-back_end](https://github.com/Campo360/campo360-back_end): API REST em AdonisJS que atende este app.
