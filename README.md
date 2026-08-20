# hapole.com

하폴(hapole) 브랜드 사이트. 1인 회사를 AI 직원들과 운영하는 과정을 기록하는 개인 브랜드입니다.

라이브: [hapole.com](https://hapole.com)

## 구성

- 정적 원페이지 (`index.html`) - 프레임워크 없이 HTML/CSS/JS
- 구독 API (`api/subscribe.js`) - Vercel Serverless Function + Neon Postgres
- UTM 리다이렉트 (`vercel.json`) - `/i`(인스타그램), `/t`(스레드) 바이오 링크용
- GA4 / 서치콘솔 연동

## 배포

Vercel에 연결돼 있고 main 푸시 시 자동 배포됩니다. 구독 API는 `DATABASE_URL` 환경변수(Neon)가 필요합니다.

## 채널

- 사이트: [hapole.com](https://hapole.com)
- 스레드: [@ps.victorialee](https://www.threads.com/@ps.victorialee)
