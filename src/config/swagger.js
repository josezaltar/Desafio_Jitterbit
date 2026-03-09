const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Orders API',
      version: '1.0.0',
      description: 'API para gerenciamento de pedidos',
    },
    // Configura o Swagger para aceitar o token JWT
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [{ bearerAuth: [] }],
    servers: [{ url: 'http://localhost:3000' }],
  },
  // Onde estão os comentários JSDoc com as definições das rotas
  apis: ['./src/routes/*.js'],
};

module.exports = swaggerJsdoc(options);