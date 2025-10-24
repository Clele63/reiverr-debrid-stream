FROM mcr.microsoft.com/devcontainers/typescript-node:22

ENV NODE_ENV=development

RUN mkdir -p /workspaces/reiverr-debrid-stream
WORKDIR /workspaces/reiverr-debrid-stream

COPY package.json .

# RUN npm i --ignore-scripts
# RUN npm i --prefix backend --ignore-scripts

RUN mkdir -p ./config

RUN ln -s /workspaces/reiverr-debrid-stream/config /config

EXPOSE 5173

USER node

