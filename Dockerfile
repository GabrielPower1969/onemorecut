# Renders the demo in Linux. Remotion downloads its own headless Chrome; these are the libraries it needs.
FROM node:22-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg fonts-noto-cjk libnss3 libdbus-1-3 libatk1.0-0 libgbm1 libasound2 \
    libxrandr2 libxkbcommon0 libxfixes3 libxcomposite1 libxdamage1 libatk-bridge2.0-0 libpango-1.0-0 libcairo2 libcups2 && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json ./
RUN npm install --no-audit --no-fund
COPY . .
CMD ["sh", "-c", "sh scripts/make-sample.sh && npx remotion render demo/src/index.ts Demo out/demo.mp4 --public-dir=demo/public"]
