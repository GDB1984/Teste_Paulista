# Sonora BR - Agregador de Músicas Brasileiras

Plataforma moderna de agregação de músicas focada no público jovem brasileiro, com estética urbana/neon e dark mode.

## Stack Tecnológica

- **Framework**: Next.js 16 (App Router) + TypeScript
- **Estilo**: Tailwind CSS 4 com tema dark/neon
- **Backend/BaaS**: Supabase (autenticação + banco de dados)
- **APIs**: Spotify Web API + YouTube Data API
- **Estado**: Zustand
- **Testes**: Jest + React Testing Library

## Funcionalidades

- **Top Hits Brasil**: Dashboard com músicas em alta no Brasil
- **Busca**: Pesquisa por músicas, artistas e álbuns
- **Camps**: Playlists temáticas por gêneros brasileiros (Trap, Funk, MPB, Indie BR, Sertanejo, etc.)
- **Player Integrado**: Player com widgets oficiais do Spotify e YouTube
- **Mobile-First**: Design responsivo com navegação adaptativa
- **Dark Mode**: Tema escuro obrigatório com estética neon

## Começando

### Pré-requisitos

- Node.js 20+
- npm

### Instalação

```bash
git clone https://github.com/GDB1984/sonora-br.git
cd sonora-br
npm install
```

### Configuração

Copie o arquivo `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

Preencha as variáveis de ambiente:

- **Supabase**: Crie um projeto em [supabase.com](https://supabase.com)
- **Spotify**: Registre um app em [developer.spotify.com](https://developer.spotify.com/dashboard)
- **YouTube**: Crie uma API key em [console.cloud.google.com](https://console.cloud.google.com)

### Desenvolvimento

```bash
npm run dev
```

O app estará disponível em [http://localhost:3000](http://localhost:3000).

### Testes

```bash
npm test
```

### Build

```bash
npm run build
```

## Estrutura do Projeto

```
src/
├── app/                    # App Router pages
│   ├── page.tsx           # Home/Dashboard
│   ├── search/            # Busca
│   ├── artist/[id]/       # Página do artista
│   ├── album/[id]/        # Página do álbum
│   ├── camps/             # Playlists temáticas
│   └── api/               # Route handlers (Spotify, YouTube)
├── components/
│   ├── layout/            # Navbar
│   ├── cards/             # TrackCard, ArtistCard, CampCard
│   ├── player/            # Player integrado
│   └── ui/                # SearchInput, GenreFilter, SectionHeader
├── lib/                   # Utilitários, clients (Supabase, Spotify, YouTube)
├── store/                 # Zustand stores
├── types/                 # TypeScript types
└── __tests__/             # Testes unitários
```

## Gêneros Brasileiros Suportados

| Gênero       | Cor do tema  |
| ------------ | ------------ |
| Trap BR      | Rosa         |
| Funk         | Laranja      |
| Indie BR     | Roxo         |
| MPB          | Azul         |
| Sertanejo    | Amarelo      |
| Pagode       | Verde        |
| Rap BR       | Vermelho     |
| Pop BR       | Pink         |
| Rock BR      | Violeta      |
| Bossa Nova   | Ciano        |

## Próximos Passos

1. Configurar as Client IDs do Spotify e Google para dados reais
2. Implementar autenticação social (Google + Spotify) via Supabase Auth
3. Criar esquema do banco para persistência de Camps dos usuários
4. Adicionar sistema de likes e compartilhamento
5. Implementar PWA para experiência mobile nativa

## Licença

MIT
