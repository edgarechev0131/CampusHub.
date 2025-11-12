# Usar una imagen base de Node.js
FROM node:18-alpine

# Establecer el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar el package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto del código de tu proyecto
COPY . .

# Exponer el puerto 3000
EXPOSE 3000

# El comando para iniciar la aplicación (usando el script "dev" que creaste)
CMD [ "npm", "run", "dev" ]