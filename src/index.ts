import { createServer } from "node:http";
import { createApplication } from "./app/index";

async function main() {
  try {
    const app = createApplication();
    const server = createServer(app);
    const PORT: number = 8080;
    server.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
  }
}

main();
