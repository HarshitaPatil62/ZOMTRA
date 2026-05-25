import { z } from "zod";
import { User } from "../models/user.model.js";
import { signToken } from "../middleware/auth.js";

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  password: z.string().min(6),
});

export async function signup(req, res, next) {
  try {
    const data = signupSchema.parse(req.body);
    const exists = await User.findOne({
      $or: [
        data.email ? { email: data.email } : null,
        data.phone ? { phone: data.phone } : null,
      ].filter(Boolean),
    });
    if (exists) return res.status(409).json({ error: "User already exists" });
    const user = new User({ name: data.name, email: data.email, phone: data.phone });
    await user.setPassword(data.password);
    await user.save();
    res.status(201).json({ token: signToken(user), user: serialize(user) });
  } catch (e) {
    next(e);
  }
}

const loginSchema = z.object({
  emailOrPhone: z.string(),
  password: z.string(),
});

export async function login(req, res, next) {
  try {
    const { emailOrPhone, password } = loginSchema.parse(req.body);
    const user = await User.findOne({
      $or: [{ email: emailOrPhone.toLowerCase() }, { phone: emailOrPhone }],
    });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    const ok = await user.checkPassword(password);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });
    res.json({ token: signToken(user), user: serialize(user) });
  } catch (e) {
    next(e);
  }
}

export async function me(req, res) {
  const user = await User.findById(req.user.sub);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(serialize(user));
}

function serialize(u) {
  return {
    id: u._id,
    name: u.name,
    email: u.email,
    phone: u.phone,
    role: u.role,
    addresses: u.addresses,
    pro: u.pro,
  };
}
