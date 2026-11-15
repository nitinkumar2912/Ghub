import assert from "node:assert/strict";
import test from "node:test";
import { isRequestOriginAllowed } from "../src/lib/origin.js";

function request(protocol, host) {
  return { protocol, get: (header) => (header === "host" ? host : undefined) };
}

test("allows the configured frontend origin", () => {
  assert.equal(
    isRequestOriginAllowed(request("https", "api.example.com"), "https://web.example.com", [
      "https://web.example.com",
    ]),
    true,
  );
});

test("allows the current same-origin deployment", () => {
  assert.equal(
    isRequestOriginAllowed(
      request("https", "ghub-chatify-app.onrender.com"),
      "https://ghub-chatify-app.onrender.com",
      ["http://localhost:5173"],
    ),
    true,
  );
});

test("continues rejecting an unrelated origin", () => {
  assert.equal(
    isRequestOriginAllowed(
      request("https", "ghub-chatify-app.onrender.com"),
      "https://attacker.example",
      ["http://localhost:5173"],
    ),
    false,
  );
});

test("allows requests without an Origin header", () => {
  assert.equal(isRequestOriginAllowed(request("https", "api.example.com"), undefined, []), true);
});
