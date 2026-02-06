const express = require("express");
const taskRoutes = require("./routes/taskRoutes");
const logger = require("./middlewares/loggerMiddleware");
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./swagger/swagger.yaml');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/", (req, res) => { 
    res.json({ success: true, message: "Task API running" }); 
});

app.use("/tasks", taskRoutes);

app.use((req, res) => { 
    res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
    
    app.listen(PORT, () => {
        console.log(`Server is listening on ${PORT}`);
    });
}

module.exports = app;