import { commands, env, Uri, window, workspace, type ExtensionContext } from "vscode";
import { get } from "node:https";

const releases = "https://github.com/BestGameClips/NoxRPC/releases";
const endpoint = "https://api.github.com/repos/BestGameClips/NoxRPC/releases/latest";
const parse = (s: string) => /^v?(\d+)\.(\d+)\.(\d+)$/.exec(s)?.slice(1).map(Number);
function newer(next: string, current: string) {
    const a = parse(next), b = parse(current);
    if (!a || !b) return false;
    for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
    return false;
}
function latest(): Promise<{tag_name: string; draft: boolean; prerelease: boolean}> {
    return new Promise((resolve, reject) => {
        const req = get(endpoint, {headers: {"User-Agent":"NoxRPC", Accept:"application/vnd.github+json"}}, res => {
            if (res.statusCode !== 200) { res.resume(); reject(new Error("Release API unavailable")); return; }
            let body = "";
            res.setEncoding("utf8");
            res.on("data", chunk => { body += chunk; if (body.length > 1024 * 1024) req.destroy(new Error("Response too large")); });
            res.on("error", reject);
            res.on("end", () => { try { resolve(JSON.parse(body)); } catch (e) { reject(e); } });
        });
        req.setTimeout(8000, () => req.destroy(new Error("Request timed out")));
        req.on("error", reject);
    });
}
export function registerUpdates(ctx: ExtensionContext) {
    const version = String(ctx.extension.packageJSON.version);
    let busy = false;
    const check = async (manual: boolean) => {
        if (busy) return;
        busy = true;
        try {
            const release = await latest();
            if (!release.draft && !release.prerelease && newer(release.tag_name, version)) {
                if (!manual && ctx.globalState.get("lastNotifiedRelease") === release.tag_name) return;
                await ctx.globalState.update("lastNotifiedRelease", release.tag_name);
                const action = await window.showInformationMessage("NoxRPC " + release.tag_name + " is available (installed: " + version + ").", "Release notes and download");
                if (action) await env.openExternal(Uri.parse(releases + "/tag/" + release.tag_name));
            } else if (manual) void window.showInformationMessage("NoxRPC " + version + " is up to date.");
        } catch { if (manual) void window.showWarningMessage("NoxRPC: no published release could be checked."); }
        finally { busy = false; }
    };
    ctx.subscriptions.push(commands.registerCommand("noxrpc.checkUpdates", () => check(true)),
        commands.registerCommand("noxrpc.releaseNotes", () => env.openExternal(Uri.parse(releases))));
    const automatic = () => { if (workspace.getConfiguration("noxrpc").get("updates.checkAutomatically", true)) void check(false); };
    const timer = setInterval(automatic, 6 * 60 * 60 * 1000);
    ctx.subscriptions.push({dispose: () => clearInterval(timer)});
    automatic();
}
