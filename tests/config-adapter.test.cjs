const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
test("configuration adapter works with frozen VS Code configuration", async () => {
    const calls = [];
    const config = Object.freeze({
        get: (key, fallback) => key === "enable" ? true : fallback,
        has: key => key === "enable",
        inspect: key => ({key}),
        update: async (...args) => { calls.push(args); }
    });
    const workspace = { getConfiguration: () => config };
    const source = fs.readFileSync("src/config.ts", "utf8").split("export const getConfig = ")[1]
        .replace("(): ExtensionConfiguration =>", "() =>")
        .replace("key: string, fallback?: unknown", "key, fallback")
        .replace("key: string", "key")
        .replace(" as ExtensionConfiguration", "");
    const adapter = new Function("workspace", "internalDefaults", "return (" + source.trim().replace(/;$/, "") + ")")(workspace, {"status.idle.check":false})();
    assert.equal(adapter.get("enable"), true);
    assert.equal(adapter.get("status.idle.check"), false);
    assert.equal(adapter.get("missing", 42), 42);
    assert.equal(adapter.has("status.idle.check"), true);
    assert.deepEqual(adapter.inspect("enable"), {key:"enable"});
    await adapter.update("enable", false, 1);
    assert.deepEqual(calls, [["enable", false, 1]]);
});
