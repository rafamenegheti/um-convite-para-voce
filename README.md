# 💌 Convite de encontro 🦄

Site (Next.js, feito pra celular) que convida ela pra um encontro a distância:
envelope que abre → cartinha → **sim / não** → **só conversar** ou **assistir um filme**
(com busca em português + recomendados: Donnie Darko, Monstros S.A. e Ratatouille) →
**sexta 11/12, sábado 12/12 ou domingo 13/12** + horário → ingresso de cinema → confete,
contagem regressiva e o botão da **salinha** (Discord). A resposta é salva no **Neon** e
(opcional) você recebe uma **notificação no celular**.

---

## 1. Personalize (2 min)

Abra `src/lib/config.ts` e preencha:

- `nomeDela`: o nome dela (aparece na cartinha)
- `nomeDele`: seu nome (assinatura)
- `salinha.link`: link do convite do Discord (crie um convite que **nunca expira**)
- se quiser: dias e horários

## 2. Chave de filmes, TMDB (grátis, 3 min)

1. Crie uma conta em https://www.themoviedb.org/signup
2. Vá em **Configurações → API** e peça uma chave (uso pessoal / "Developer")
3. Copie a **Chave da API** (ou o **Token de leitura**, os dois funcionam)

Sem essa chave o site funciona igual, mas a busca vira "anotar o nome do filme".

## 3. Publicar na Vercel (5 min)

Opção rápida, pelo terminal, dentro da pasta do projeto:

```bash
npx vercel
```

(faz login, aceita as opções padrão). Depois, para publicar a versão final:

```bash
npx vercel --prod
```

Ou suba o projeto pro GitHub e importe em https://vercel.com/new.

## 4. Banco de dados, Neon (2 min)

No painel do projeto na Vercel: **Storage → Create Database → Neon** → conecte ao projeto.
Isso cria a variável `DATABASE_URL` sozinho. A tabela `respostas` é criada automaticamente
na primeira resposta.

(Também dá pra criar direto em https://neon.tech e colar a connection string em `DATABASE_URL`.)

## 5. Variáveis de ambiente

Na Vercel: **Settings → Environment Variables** (veja `.env.example`):

| Variável        | Pra quê                                                        |
| --------------- | -------------------------------------------------------------- |
| `TMDB_API_KEY`  | busca de filmes em português                                   |
| `DATABASE_URL`  | onde as respostas ficam salvas (a integração do Neon já coloca) |
| `ADMIN_KEY`     | uma senha sua, para ver as respostas                           |
| `NTFY_TOPIC`    | (opcional) notificação no celular                              |

Depois de mudar variáveis, faça um novo deploy (`npx vercel --prod` ou **Redeploy** no painel).

## 6. Ver a resposta dela

- Abra `https://SEU-SITE.vercel.app/respostas?chave=SUA_ADMIN_KEY`
- ou no Neon: **Tables → respostas**

**Notificação no celular (opcional):** instale o app **ntfy** (iPhone/Android), toque em
"+" e assine um tópico com nome difícil de adivinhar (ex: `encontro-k7x92mq4`). Coloque o
mesmo nome em `NTFY_TOPIC`. Quando ela responder, chega um "Ela topou o encontro!! 🦄".

## Dicas

- **Testar sem bagunçar:** abra o site com `?reset` no fim (`/?reset`) para apagar a resposta
  salva no seu celular e começar do zero. Para apagar respostas de teste do banco, rode no
  SQL Editor do Neon: `DELETE FROM respostas;`
- Se ela mudar de ideia, a resposta dela é **atualizada** (não duplica).
- Quando ela abrir o link de novo, vê o encontro marcado, a contagem e o botão da salinha.
- A prévia do link no WhatsApp/Instagram já vem pronta ("Um convite pra você 💌").

## Rodar no seu computador

```bash
npm install
cp .env.example .env.local   # preencha o que tiver
npm run dev                  # http://localhost:3000
```

---

Filmes e pôsteres via TMDB. Este site usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.
