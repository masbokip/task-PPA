const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const routesproducts = require("./src/routes/Kasir/product");
const routeskomponents = require("./src/routes/Kasir/components");
const routesbomz = require("./src/routes/Kasir/bomz");
const routestr = require("./src/routes/Kasir/order");

const associateModels = require("./src/models/associations");
associateModels();

const app = express();
app.set("port", 5000);
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static("public"));


app.use("/api", routesproducts);
app.use("/api", routeskomponents);
app.use("/api", routesbomz);
app.use("/api", routestr);

app.listen(app.get("port"), () => {
  console.log(`Server started at http://localhost:${app.get("port")}`);
});

module.exports = app;
