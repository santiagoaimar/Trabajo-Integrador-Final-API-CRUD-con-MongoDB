import { app } from "./app";
import { connectDB } from "./config/db";
import { env } from "./utils/env";

const start = async () => {
  try {
    await connectDB();
    app.listen(env.PORT, () => {
      console.log(`🚀 Server corriendo en http://localhost:${env.PORT}`);
    });
  } catch (err) {
    console.error("❌ Error iniciando servidor:", err);
    process.exit(1);
  }
};

start();