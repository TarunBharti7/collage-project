import express from "express";
import jwt from "jsonwebtoken";
import { verifyAdmin } from "../utils/adminAuth.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    if (
      req.body.email == process.env.ADMIN_EMAIL &&
      req.body.password == process.env.ADMIN_PASSWORD
    ) {
      const email = await req.body.email;
      const token = jwt.sign({email}, process.env.JWT_ADMIN_SECRET_KEY, {
        expiresIn: "1d",
      });
      res.cookie("token", token);
      return res.json({ Status: "Success" });
    } else {
      return res.json({ Error: "Email & password not match" });
    }
  } catch (error) {
    return res.json({ Error: "incorrect credentials" });
  }
});

router.get("/logout", (req, res) => {
    res.clearCookie("token");
    return res.json({Status: "Success"})
})

router.get("/room",verifyAdmin, (req,res) => {
    return res.json({message: "welcome to admin block"})
})


export default router;