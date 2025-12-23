import { Request, Response, NextFunction } from "express";

export function bearerAuth(req: Request, res: Response, next: NextFunction) {
  console.log("bearerAuth executed"); // <— проверка
  const authHeader = req.headers["authorization"];
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json();
  }

  const token = authHeader.split(" ")[1];

  if (token !== "test-token-chat") {
    return res.status(403).json({ message: "Forbidden" });
  }

  next();
}
