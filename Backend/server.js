
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./src/config/swagger.js";
import servicosRoutes from "./src/routes/servicosRoutes.js";
import usuariosRoutes from "./src/routes/usuariosRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (req, res) => {
    res.json({ mensagem: "API FazAí funcionando!" });
});

app.use("/servicos", servicosRoutes);
app.use("/usuarios", usuariosRoutes);

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
