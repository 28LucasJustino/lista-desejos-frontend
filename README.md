# Wishlist App — Frontend (dope.security Aesthetic)

Frontend da aplicação Wishlist desenvolvido em **Angular 20**, com **TypeScript**, **Tailwind CSS v4** e a linguagem de design **dope.security — Midnight terminal with violet beacons**.

---

## 🎨 Identidade Visual (dope.security Design System)

- **Canvas no Vazio**: Fundo `#090909` com superfícies planas sem sombras pesadas.
- **Faróis Violeta (Signal Violet)**: A cor `#af50ff` é racionada e aplicada como iluminação de pista — pontos de beacon, glows sutis e cartão de destaque (*Violet Bloom Card*).
- **Tipografia Editorial & Boarding Pass**:
  - **Whyte Inktrap (Inter)**: Tipografia geométrica principal para corpo, botões e labels.
  - **Whyte Inktrap Mono (JetBrains Mono)**: Carimbos de cabeçalho em caixa alta com espaçamento extremo (`tracking-[0.2em]`).
  - **GrandSlang (Lora Italic)**: Serif display itálica reservada para momentos de impacto no Hero.
- **Linhas Hairline**: Traços de 1px a 10-15% de opacidade substituindo sombras.
- **Bordas Arredondadas Exatas**:
  - Cartões: `19.2px` (`rounded-cards`)
  - Pílulas: `1584px` (`rounded-pills`)
  - Botões de Controlo: `8px` (`rounded-buttons`)
  - Pequenos Controlos: `6px` (`rounded-smallcontrols`)
- **Barra de Navegação Frosted**: `rgba(51, 50, 72, 0.7)` com `backdrop-filter: blur(10px)`.
- **Rodapé com Carimbo de Coordenadas GPS**: Assinatura postal geolocalizada em tempo real.

---

## ⚡ Funcionalidades Implementadas

1. **Autenticação Reativa (`/login` e `/register`)**:
   - Formulários reativos com validações instantâneas de formato de e-mail e força de senha.
   - Botão para preenchimento rápido de utilizador de demonstração (`demo@wishlist.io`).
   - Gestão de sessão em `localStorage` e reatividade com `BehaviorSubject`.
2. **Segurança no Front-end**:
   - `AuthGuard`: Protege as rotas privadas (`/dashboard`), redirecionando não autenticados para `/login`.
   - `LoginGuard`: Impede utilizadores já logados de acederem a `/login` ou `/register`.
   - `AuthInterceptor`: Injeta o cabeçalho `Authorization: Bearer <token>` em todas as requisições e interceta códigos `401/403` para encerramento de sessão automático.
3. **Painel do Dashboard (`/dashboard`)**:
   - **Hero Boarding Pass**: Passagem de embarque com rota de voo (`DISCOVERY ✈ ACQUIRED`), código de barras simulado e sumário de valor total.
   - **Linha de Métricas**: 4 cartões conectados (Total de Artigos, Beacons de Alta Prioridade, Pendentes, e Cartão Violet Bloom de Comprados).
   - **Pesquisa em Tempo Real**: Campo de busca com debounce (300ms) por título e descrição.
   - **Filtros Combinados**: Filtros de Prioridade (`ALL`, `HIGH`, `MEDIUM`, `LOW`) e Status (`ALL`, `PENDING`, `RESERVED`, `PURCHASED`).
   - **Ciclo Rápido de Status**: Botão interativo no próprio card para avançar de `PENDING` -> `RESERVED` -> `PURCHASED`.
   - **Modal de Criação e Edição**: Formulário modal com pré-visualização ao vivo de imagem, preços, notas e links externos.
   - **Modal de Confirmação de Exclusão**: Confirmação explícita antes de remover da base de dados.

---

## 🛠️ Como Executar

### Instalar Dependências (já instaladas)
```bash
npm install
```

### Iniciar Servidor de Desenvolvimento
```bash
npm start
```
ou:
```bash
ng serve --open
```
Aceda à aplicação em: **[http://localhost:4200](http://localhost:4200)**.
