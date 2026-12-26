import { Elysia, t } from "elysia";

const app = new Elysia()
  .get("/", () => ({
    message: "Hola, mundo",
  }))
  .get("/api/users", () => [
    { id: 1, name: "ana" },
    { id: 2, name: "Elyzabeth" },
  ])
  .post(
    "/api/users",
    {
      body: t.Object({
        name: t.String({ minLength: 1 }),
        email: t.String({ format: "email" }),
      }),
    },
    ({ body, set }) => {
      set.status = 201;

      return {
        message: "Usuario recibido correctamente",
        data: body,
      };
    },
  )
  .compile();

// La llamada a .compile() prepara los manejadores de las rutas,
// y app.handle(request) procesa cada solicitud HTTP
export default {
  fetch: (request: Request) => app.handle(request),
};
