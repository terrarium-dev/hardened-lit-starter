FROM docker.io/library/node:26.14.0-trixie-slim@sha256:0266f6c9d930c7e62881a56f737231ea23fc02b0e96703da0784a09032f71389
ENV LANG=C.UTF-8
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates git less \
 && rm -rf /var/lib/apt/lists/*
RUN npm install -g --ignore-scripts pnpm@11.28.11
USER node
