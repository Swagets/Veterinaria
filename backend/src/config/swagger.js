import swaggerJSDoc from "swagger-jsdoc";

const opciones = {
  definition: {
    openapi: "3.0.3",

    info: {
      title: "SmartVet API",
      version: "1.0.0",
      description: "API REST del sistema de gestión veterinaria SmartVet"
    },

    servers: [
      {
        url: "http://localhost:3000",
        description: "Servidor de desarrollo"
      }
    ],

    tags: [
      {
        name: "Autenticación",
        description: "Gestión de usuarios y autenticación"
      }
    ]
  },

  apis: ["./src/routes/*.js"]
};

const swaggerSpec = swaggerJSDoc(opciones);

export default swaggerSpec;
