const jwt = require("jsonwebtoken");
const jwksClient = require("jwks-rsa");

const client = jwksClient({
  jwksUri: `${process.env.SUPABASE_URL}/auth/v1/.well-known/jwks.json`,
  cache: true,
  cacheMaxAge: 10 * 60 * 1000, // 10 minutes — avoids refetching keys on every request
});

function getSigningKey(header, callback) {
  client.getSigningKey(header.kid, (err, key) => {
    if (err) return callback(err);
    callback(null, key.getPublicKey());
  });
}

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing bearer token" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, getSigningKey, { algorithms: ["ES256"] }, (err, payload) => {
  if (err) {
    console.error("JWT verify failed:", err.message);   // add this line
    return res.status(401).json({ error: "Invalid or expired token" });
  }
  req.userId = payload.sub;
  next();
});
}

module.exports = requireAuth;