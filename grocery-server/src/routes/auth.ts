import { Request, Response, Router } from "express";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { User } from "../models/user";
import verifyToken from "../middleware/auth";

const router = Router();

router.get("/", verifyToken, async (req, res) => {
  try {
    const user = await User.findById((req as any).userId).select("-password");
    if (!user)
      return res
        .status(400)
        .json({ success: false, message: "User not found" });
    res.json({ success: true, user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

router.post("/signup", async (req: Request, res: Response) => {
  const { email, password, firstName, lastName } = req.body;

  // Validate
  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "Missing email and/or password" });
  }
  try {
    const user = await User.findOne({ email });

    if (user) {
      return res
        .status(400)
        .json({ success: false, message: "Email already taken" });
    }

    const hashedPassword = await argon2.hash(password);
    const newUser = new User({
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: hashedPassword,
    });
    await newUser.save();

    // Return token
    const secretKey = process.env.ACCESS_TOKEN_SECRET || "MY_SECRET_KEY";
    const accessToken = jwt.sign({ userId: newUser._id }, secretKey);

    const userResponse = {
      id: newUser._id,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      email: newUser.email,
    };

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: userResponse,
      accessToken,
    });
  } catch (error) {
    res.status(422).send(error.message);
  }
});

router.post("/login", async (req: Request, res: Response) => {
  const { email, password } = req.body;

  // Validate
  if (!email || !password) {
    return res.status(400).send("Missing email and/or password");
  }
  try {
    // Check for existing user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).send("Incorrect email or password");
    }

    // Email found
    const passwordValid = await argon2.verify(user.password, password);
    if (!passwordValid) {
      return res.status(400).send("Incorrect email or password");
    }

    // Return token
    const secretKey = process.env.ACCESS_TOKEN_SECRET || "MY_SECRET_KEY";
    const accessToken = jwt.sign({ userId: user._id }, secretKey);

    res.json({
      success: true,
      message: "Logged in successfully",
      accessToken,
    });
  } catch (error) {
    res.status(422).send(error.message);
  }
});

export default router;
