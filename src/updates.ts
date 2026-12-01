import { commands, env, Uri, window, workspace, ProgressLocation, type ExtensionContext } from "vscode";
import { get } from "node:https";
import { createHash } from "node:crypto";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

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
// Only accept release assets from our repository and GitHub's HTTPS CDN.
function download(url: string, limit: number, redirects = 0): Promise<Buffer> {
    return new Promise((resolve, reject) => {
        const target = new URL(url);
        const host = target.hostname;
        if (target.protocol !== "https:" || target.username || target.password || target.port ||
            !["github.com", "release-assets.githubusercontent.com", "objects.githubusercontent.com"].includes(host) ||
            (host === "github.com" && !target.pathname.startsWith("/BestGameClips/NoxRPC/releases/download/")) || redirects > 5) {
            reject(new Error("Unexpected download location")); return;
        }
        const req = get(target, {headers: {"User-Agent":"NoxRPC"}}, res => {
            if ([301,302,303,307,308].includes(res.statusCode ?? 0) && res.headers.location) {
                res.resume(); download(new URL(res.headers.location, target).href, limit, redirects + 1).then(resolve, reject); return;
            }
            if (res.statusCode !== 200) { res.resume(); reject(new Error("Download failed")); return; }
            const chunks: Buffer[] = []; let size = 0;
            res.on("data", (chunk: Buffer) => { size += chunk.length; if (size > limit) req.destroy(new Error("Asset too large")); else chunks.push(chunk); });
            res.on("error", reject);
            res.on("end", () => resolve(Buffer.concat(chunks)));
        });
        req.setTimeout(30000, () => req.destroy(new Error("Download timeout")));
        req.on("error", reject);
    });
}
async function install(tag: string) {
    if (!/^v\\d+\\.\\d+\\.\\d+$/.test(tag)) throw new Error("Invalid release tag");
    const base = releases + "/download/" + tag + "/";
    await window.withProgress({location: ProgressLocation.Notification, title:"NoxRPC: Downloading and verifying update"}, async () => {
        const [vsix, checksum] = await Promise.all([download(base+"noxrpc.vsix", 64*1024*1024), download(base+"noxrpc.vsix.sha256", 4096)]);
        const expected = /^([a-f0-9]{64})[ \t]+\*?noxrpc\.vsix\s*$/i.exec(checksum.toString("utf8"))?.[1];
        if (!expected || createHash("sha256").update(vsix).digest("hex") !== expected.toLowerCase()) throw new Error("Checksum verification failed");
        const dir = await mkdtemp(join(tmpdir(),"noxrpc-"));
        try {
            const file = join(dir,"noxrpc.vsix");
            await writeFile(file, vsix, {flag:"wx"});
            await commands.executeCommand("workbench.extensions.installExtension", Uri.file(file));
        } finally { await rm(dir,{recursive:true,force:true}); }
    });
    const reload = await window.showInformationMessage("NoxRPC update installed. Reload VS Code to activate it.", "Reload Window");
    if (reload) await commands.executeCommand("workbench.action.reloadWindow");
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
                const action = await window.showInformationMessage("NoxRPC " + release.tag_name + " is available (installed: " + version + ").", "Install update", "Release notes");
                if (action === "Release notes") await env.openExternal(Uri.parse(releases + "/tag/" + release.tag_name));
                if (action === "Install update") {
                    const confirm = await window.showWarningMessage("Install NoxRPC " + release.tag_name + " from the official GitHub repository?", {modal:true}, "Install");
                    if (confirm === "Install") await install(release.tag_name);
                }
            } else if (manual) void window.showInformationMessage("NoxRPC " + version + " is up to date.");
        } catch { if (manual) void window.showWarningMessage("NoxRPC: release check or installation failed. Use GitHub Releases to install manually."); }
        finally { busy = false; }
    };
    ctx.subscriptions.push(commands.registerCommand("noxrpc.checkUpdates", () => check(true)),
        commands.registerCommand("noxrpc.releaseNotes", () => env.openExternal(Uri.parse(releases))));
    const automatic = () => { if (workspace.getConfiguration("noxrpc").get("updates.checkAutomatically", true)) void check(false); };
    const timer = setInterval(automatic, 6 * 60 * 60 * 1000);
    ctx.subscriptions.push({dispose: () => clearInterval(timer)});
    automatic();
}
