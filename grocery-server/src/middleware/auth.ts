import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

interface CustomJwtPayload extends JwtPayload {
  userId: string;
}

const verifyToken = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.header("Authorization");
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    res.status(401).json({ success: false, message: "Access token not found" });
    return;
  }

  try {
    const secretKey = process.env.ACCESS_TOKEN_SECRET || "MY_SECRET_KEY";
    const decoded = jwt.verify(token, secretKey) as CustomJwtPayload;

    if (!decoded.userId) {
      throw new Error("Invalid token payload");
    }

    // Attach the userId to the request object
    (req as any).userId = decoded.userId;

    next();
  } catch (error) {
    console.error(error);
    res.status(403).json({ success: false, message: "Invalid token" });
  }
};

export default verifyToken;
