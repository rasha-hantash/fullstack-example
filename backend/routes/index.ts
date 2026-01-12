import { Router } from "express"

import { taskRouter } from "./tasks"


export const apiRouter = Router()


// health check still under /api
apiRouter.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

apiRouter.use("/tasks", taskRouter)