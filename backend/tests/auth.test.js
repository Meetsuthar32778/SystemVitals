const test = require("node:test");
const assert = require("node:assert");
const requireAuth = require("../middleware/auth");

test("rejects requests with no bearer token", () => {
  const req = { headers: {} };
  let status;
  const res = { status(c) { status = c; return this; }, json() {} };
  requireAuth(req, res, () => assert.fail("next() should not be called"));
  assert.strictEqual(status, 401);
});