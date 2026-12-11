const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cookieSession = require("cookie-session");
const { OAuth2Client } = require("google-auth-library");

const app = express();
const PORT = process.env.PORT || 8080;
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const SESSION_SECRET = process.env.SESSION_SECRET;
const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "")
  .split(",").map(x => x.trim().toLowerCase()).filter(Boolean);

if (!GOOGLE_CLIENT_ID || !SESSION_SECRET || ADMIN_EMAILS.length === 0) {
  console.error("Missing required environment configuration: GOOGLE_CLIENT_ID, SESSION_SECRET, ADMIN_EMAILS");
  process.exit(1);
}

const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

app.set("trust proxy", 1);
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "https://accounts.google.com/gsi/client"],
      frameSrc: ["https://accounts.google.com"],
      connectSrc: ["'self'", "https://accounts.google.com/gsi/"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"]
    }
  },
  crossOriginEmbedderPolicy: false
}));
app.use(express.json({ limit: "32kb" }));
app.use(cookieSession({
  name: "__Host-ziet-cpd-admin",
  keys: [SESSION_SECRET],
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
  maxAge: 8 * 60 * 60 * 1000
}));

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: "draft-7", legacyHeaders: false });

app.get("/health", (_req, res) => res.status(200).json({ status: "ok", service: "ziet-cpd-admin-backend" }));

app.get("/api/auth/config", (_req, res) => {
  res.set("Cache-Control", "no-store");
  res.json({ googleClientId: GOOGLE_CLIENT_ID });
});

app.post("/api/auth/login", loginLimiter, async (req, res) => {
  try {
    const credential = req.body && req.body.credential;
    if (typeof credential !== "string" || credential.length > 10000) {
      return res.status(400).json({ error: "A valid Google credential is required." });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: GOOGLE_CLIENT_ID
    });
    const payload = ticket.getPayload();

    if (!payload || !payload.email || payload.email_verified !== true) {
      return res.status(401).json({ error: "Google account email could not be verified." });
    }

    const email = payload.email.toLowerCase();
    if (!ADMIN_EMAILS.includes(email)) {
      return res.status(403).json({ error: "This Google account is not authorised for the ZIET CPD administrator dashboard." });
    }

    req.session = {
      sub: payload.sub,
      email,
      name: payload.name || "",
      authenticatedAt: Date.now()
    };
    res.set("Cache-Control", "no-store");
    return res.json({ authenticated: true, email, name: payload.name || "" });
  } catch (_error) {
    return res.status(401).json({ error: "Google sign-in could not be verified. Please try again." });
  }
});

function requireAdmin(req, res, next) {
  if (!req.session || !req.session.sub || !ADMIN_EMAILS.includes(String(req.session.email || "").toLowerCase())) {
    return res.status(401).json({ error: "Administrator sign-in required." });
  }
  next();
}

app.get("/api/auth/me", requireAdmin, (req, res) => {
  res.set("Cache-Control", "no-store");
  res.json({ authenticated: true, email: req.session.email, name: req.session.name });
});

app.post("/api/auth/logout", requireAdmin, (req, res) => {
  req.session = null;
  res.clearCookie("__Host-ziet-cpd-admin", { path: "/", secure: process.env.NODE_ENV === "production", sameSite: "strict" });
  res.status(200).json({ authenticated: false });
});

// All future administrative APIs must use requireAdmin.
// Do not add Google Sheets write access until source mapping, backup,
// reconciliation, approval and audit logging are implemented.

app.use((err, _req, res, _next) => {
  console.error("Unhandled request error:", err && err.message ? err.message : "unknown");
  res.status(500).json({ error: "An unexpected server error occurred." });
});

app.listen(PORT, () => console.log("ZIET CPD admin backend listening on port " + PORT));
