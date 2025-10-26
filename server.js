const express = require("express");
const dataRoutes = require("./routes/data.routes");

const app = express();

const PORT = process.env.PORT || 3011;

app.use("/api/data", dataRoutes);

app.listen(PORT, () => {
  console.log("Server started on PORT ", PORT);
});
