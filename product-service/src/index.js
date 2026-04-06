const app = require("./app");
require("dotenv").config();

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Product Service running on port ${PORT}`);
  console.log(`📄 Swagger UI: http://localhost:${PORT}/api-docs`);
});