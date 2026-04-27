# 俳句 Хайку Генератор

Платформа за генериране на хайку с изкуствен интелект (Claude API).

## Стартиране локално

1. Клонирай репозиторито
2. Инсталирай зависимостите:
   ```bash
   npm install
   ```
3. Копирай `.env.example` в `.env.local` и добави твоя Anthropic API ключ:
   ```bash
   cp .env.example .env.local
   ```
4. Стартирай dev сървъра:
   ```bash
   npm run dev
   ```

## Деплой на Vercel

1. Push кода в GitHub репо
2. Свържи репото с [Vercel](https://vercel.com)
3. Добави environment variable в Vercel Dashboard:
   - `ANTHROPIC_API_KEY` = твоя Anthropic API ключ
4. Deploy!

## Технологии

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Claude API** (claude-sonnet-4)
