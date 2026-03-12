# News Aggregator — Frontend

Simulare UI pentru afișarea articolelor din pipeline-ul n8n + Supabase.

## Quick start

```bash
npm install
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000). Fără Supabase configurat, se afișează date mock.

## Configurare Supabase

1. Copiază `.env.example` → `.env.local`
2. Completează `NEXT_PUBLIC_SUPABASE_URL` și `NEXT_PUBLIC_SUPABASE_ANON_KEY` din Supabase Dashboard → Settings → API

## Documentație implementare

Vezi [`docs/FRONTEND_IMPLEMENTATION.md`](../docs/FRONTEND_IMPLEMENTATION.md) pentru arhitectură, structură, model de date și extensii.
