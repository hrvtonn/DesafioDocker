# Usa uma imagem leve do Node.js baseada em Alpine Linux
FROM node:18-alpine

# Define o diretório de trabalho dentro do contêiner
WORKDIR /app

# Copia os arquivos de dependência primeiro (otimiza o cache de camadas do Docker)
COPY package*.json ./

# Instala apenas as dependências de produção para otimizar o tamanho da imagem
RUN npm install --omit=dev

# Copia o restante do código da aplicação
COPY . .

# Expõe a porta que a aplicação utiliza
EXPOSE 3000

# Define o comando para iniciar a aplicação
CMD ["npm", "start"]