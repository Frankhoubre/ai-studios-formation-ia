// Lancer avec `npm test` (node --test, types retirés nativement par Node 22).
import { test } from "node:test";
import assert from "node:assert/strict";
import { isNoiseEvent, isNoiseMessage } from "../sentry-noise.ts";

test("l'extension Safari qui perd son onglet est du bruit (AI-STUDIOS-BLOG-1)", () => {
  assert.equal(isNoiseMessage("Invalid call to runtime.sendMessage(). Tab not found."), true);
  assert.equal(isNoiseMessage("Error: Invalid call to runtime.sendMessage(). Tab not found."), true);
  assert.equal(
    isNoiseEvent({
      exception: {
        values: [{ type: "Error", value: "Invalid call to runtime.sendMessage(). Tab not found." }],
      },
    }),
    true,
  );
});

test("le script injecté qui lit M_ID est du bruit (AI-STUDIOS-BLOG-2)", () => {
  assert.equal(isNoiseMessage("Cannot read properties of undefined (reading 'M_ID')"), true);
  assert.equal(isNoiseMessage("TypeError: Cannot read properties of undefined (reading 'M_ID')"), true);
  assert.equal(
    isNoiseEvent({
      exception: {
        values: [{ type: "TypeError", value: "Cannot read properties of undefined (reading 'M_ID')" }],
      },
    }),
    true,
  );
  assert.equal(isNoiseMessage("Cannot read properties of undefined (reading 'slug')"), false);
});

test("un message avec du contexte en plus passe toujours", () => {
  assert.equal(isNoiseMessage("Invalid call to runtime.sendMessage(). Tab not found. in ArticleBody"), false);
  assert.equal(isNoiseMessage("TypeError: Cannot read properties of undefined"), false);
  assert.equal(isNoiseEvent({ exception: { values: [{ type: "Error", value: "boom" }] } }), false);
  assert.equal(isNoiseEvent({}), false);
});
