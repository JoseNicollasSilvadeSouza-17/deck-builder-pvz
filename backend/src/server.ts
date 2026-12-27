import "@dotenvx/dotenvx/config";
import { PORT } from "./config/env.js";
import app from "./app.js";

app.listen(PORT, () => {
	console.log(`Server is running on port http://localhost:${PORT}/`);
});
