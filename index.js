require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/database");

const logger = require("./utils/logger");

logger.info("Application Started");
logger.error("My First Error");

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
});