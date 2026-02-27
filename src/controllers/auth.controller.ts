import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/user.model";
import { registerSchema, loginSchema } from "../schemas/auth.schema";
import { signToken } from "../utils/jwt";

export const register = async (req: Request, res: Response) => {
  try {
    const data = registerSchema.parse(req.body);

    const exists = await User.findOne({ email: data.email });
    if (exists) return res.status(409).json({ message: "Email ya registrado" });

    const hashed = await bcrypt.hash(data.password, 10);
    const user = await User.create({ email: data.email, password: hashed });

    return res.status(201).json({ id: user._id, email: user.email });
  } catch (error: any) {
    return res.status(400).json({ message: "Error en registro", error: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const data = loginSchema.parse(req.body);

    const user = await User.findOne({ email: data.email });
    if (!user) return res.status(401).json({ message: "Credenciales incorrectas" });

    const ok = await bcrypt.compare(data.password, user.password);
    if (!ok) return res.status(401).json({ message: "Credenciales incorrectas" });

    const token = signToken({ id: user._id, email: user.email });
    return res.json({ token });
  } catch (error: any) {
    return res.status(400).json({ message: "Error en login", error: error.message });
  }
};