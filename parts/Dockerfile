# All parts in one container. From the top folder: docker build -t game-parts -f parts/Dockerfile .
FROM node:24-bookworm-slim
WORKDIR /app
COPY parts/package.json parts/
RUN cd parts && npm install --omit=dev --no-audit --no-fund && rm -rf node_modules/three/examples node_modules/three/src
COPY LICENSE README.md ./
COPY parts parts
COPY kit kit
COPY factories factories
COPY frameworks frameworks
ENV NODE_ENV=production PORT=8080
USER node
EXPOSE 8080
HEALTHCHECK --interval=20s --timeout=4s --start-period=5s CMD ["node","-e","fetch('http://127.0.0.1:'+process.env.PORT+'/health').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"]
CMD ["node","parts/parts.mjs","serve"]
