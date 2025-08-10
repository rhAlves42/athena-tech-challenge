FROM node:22.18.0-slim

RUN mkdir -p /app
WORKDIR /app
COPY package*.json /app
COPY *lock.json /app
RUN yarn install
COPY . /app
EXPOSE 3000

CMD ["yarn", "dev"]
