import app from "./app";
import config from "./config/config";

const main = () => {
  app.listen(config.port, () => {
    console.log(`Event Hive application is running on PORT: ${config.port}`);
  });
};
main();
