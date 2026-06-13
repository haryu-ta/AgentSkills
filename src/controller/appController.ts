import { Router, Request, Response, NextFunction } from "express";
import { AppService } from "../service/appService";

const appController = Router();
const appService = new AppService();

appController.get("/", (_req: Request, res: Response) => {
	res.json({ success: true, data: { message: "Hello from SkillsProject" } });
});

appController.get("/top", async (req: Request, res: Response, next: NextFunction) => {
	try {
		await appService.processTopRequest();
		// ここには到達しないはず
		res.json({ success: true, data: {} });
	} catch (error) {
		next(error);
	}
});

export default appController;
