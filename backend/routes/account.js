const express = require("express");
const requireAuth = require("../middleware/auth");
const prisma = require("../config/prisma");

const router = express.Router();

router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

router.get("/me", requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    include: { shop: true },
  });
  if (!user) return res.status(404).json({ error: "User not found" });

  res.json({
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    plan: user.shop ? "shop_owner" : "free",
  });
});

router.patch("/me", requireAuth, async (req, res) => {
  const { displayName } = req.body;
  if (typeof displayName !== "string" || displayName.length > 100) {
    return res.status(400).json({ error: "Invalid displayName" });
  }
  const user = await prisma.user.update({
    where: { id: req.userId },
    data: { displayName },
  });
  res.json({ displayName: user.displayName });
});

router.get("/scans", requireAuth, async (req, res) => {
  const scans = await prisma.scan.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: "desc" },
  });
  res.json(scans);
});

router.get("/plan", requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    include: { shop: true },
  });
  if (!user) return res.status(404).json({ error: "User not found" });

  res.json({
    plan: user.shop ? "shop_owner" : "free",
    subscriptionStatus: user.shop?.subscriptionStatus ?? null,
  });
});

module.exports = router;