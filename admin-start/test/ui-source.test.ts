import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import {
  DEFAULT_TEMPLATE_PREFERENCES,
  readTemplatePreferences,
  templatePalette,
} from "../app/src/lib/templatePreferences";

test("ported layout CSS and preference logic match recorded crmAdmin source", async () => {
  const manifest = JSON.parse(
    await readFile(
      new URL("./fixtures/crm-ui-source.json", import.meta.url),
      "utf8",
    ),
  ) as { files: Record<string, string> };
  for (const [file, expected] of Object.entries(manifest.files)) {
    const ported = await readFile(
      new URL(`../app/src/${file}`, import.meta.url),
      "utf8",
    );
    assert.equal(
      createHash("sha256").update(ported.replace(/\s+/g, "")).digest("hex"),
      expected,
      file,
    );
  }
});
test("original preferences reject malformed persisted data and keep original defaults", () => {
  assert.equal(DEFAULT_TEMPLATE_PREFERENCES.layout, "sidebar");
  assert.equal(DEFAULT_TEMPLATE_PREFERENCES.customColor, "#2563eb");
  const parsed = readTemplatePreferences({
    layout: "invalid",
    customColor: "javascript:bad",
    containerWidth: -1,
  });
  assert.equal(parsed.layout, "sidebar");
  assert.equal(parsed.customColor, "#2563eb");
  assert.equal(parsed.containerWidth, 1280);
  assert.equal(templatePalette("custom", "#2563eb").length, 10);
});
