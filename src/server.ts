import app from "./app";
import config from "./config/env";
import initDB from "./db/initDB";

const main = async () => {
  try {
    await initDB();
    app.listen(config.port, () => {
      console.log(`Event Hive application is running on PORT: ${config.port}`);
    });
  } catch (error) {
    process.exit(1);
  }
};
main();
