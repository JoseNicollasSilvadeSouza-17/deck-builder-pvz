import express, {
	type Application,
	type Request,
	type Response,
	type NextFunction,
} from "express";
import { ZodError } from "zod";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import type { HandleError } from "./shared/types/errors.type.js";
import routerPublic from "./routes/public.route.js";

const app: Application = express();

app.use(express.json());
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));

app.get("/health", (req: Request, res: Response) => {
	res.sendStatus(200);
});

app.get("/version", (req: Request, res: Response) => {
	res.json({ version: "0.0.1-alpha" });
});

app.use("/api/v1/plants/", routerPublic);

app.use((error: HandleError, req: Request, res: Response, next: NextFunction) => {
	if (error instanceof ZodError) {
		return res.status(400).json(error.issues);
	}

	console.error(error);
	res.sendStatus(500);
});

export default app;
