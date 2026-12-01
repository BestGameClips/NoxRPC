import { workspace, window, Uri, commands, ConfigurationTarget, type ExtensionContext } from "vscode";
import type { SetActivity } from "@xhayper/discord-rpc";
import { dataClass } from "./data";
import { isExcluded } from "./helpers/isExcluded";
import { getConfig } from "./config";
import { CONFIG_KEYS } from "./constants";

const assets = "https://raw.githubusercontent.com/BestGameClips/NoxRPC/noxrpc/project-profiles/assets/themes/";
const trust = () => (workspace as typeof workspace & { isTrusted?: boolean }).isTrusted === true;
const themes = ["pure-dark", "cyber-blue", "purple-night", "terminal"] as const;
type Theme = typeof themes[number];
const isTheme = (v: unknown): v is Theme => themes.includes(v as Theme);
type Profile = { theme?: Theme; enabled?: boolean; github?: string; images?: { large?: string; small?: string }; showTimestamp?: boolean };
const object = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
function github(v: unknown): string | undefined {
    if (typeof v !== "string") return;
    try {
        const u = new URL(v);
        if (u.protocol === "https:" && u.hostname === "github.com" && !u.port && !u.username && !u.password && !u.search && !u.hash && /^\/[\w.-]+(?:\/[\w.-]+)?\/?$/.test(u.pathname)) return u.href;
    } catch {}
    return;
}
function image(v: unknown): string | undefined {
    if (typeof v !== "string" || v.length > 512) return;
    try {
        const u = new URL(v);
        if (u.protocol === "https:" && ["raw.githubusercontent.com", "images.githubusercontent.com", "cdn.discordapp.com", "media.discordapp.net"].includes(u.hostname) && !u.username && !u.password && !u.port) return u.href;
    } catch {}
    return;
}
function validate(v: unknown): Profile {
    if (!object(v) || (v.version !== undefined && v.version !== 1)) throw new Error("Invalid profile");
    if (v.theme !== undefined && !isTheme(v.theme)) throw new Error("Invalid theme");
    if (v.enabled !== undefined && typeof v.enabled !== "boolean") throw new Error("Invalid enabled");
    if (v.showTimestamp !== undefined && typeof v.showTimestamp !== "boolean") throw new Error("Invalid showTimestamp");
    if (v.github !== undefined && v.github !== "" && v.github !== "auto" && !github(v.github)) throw new Error("Invalid GitHub URL");
    if (v.images !== undefined && (!object(v.images) || (v.images.large !== undefined && !image(v.images.large)) || (v.images.small !== undefined && !image(v.images.small)))) throw new Error("Invalid images");
    return v as Profile;
}
function root() {
    const uri = window.activeTextEditor?.document.uri;
    if (uri && uri.scheme !== "untitled") return workspace.getWorkspaceFolder(uri);
    return workspace.workspaceFolders?.length === 1 ? workspace.workspaceFolders[0] : undefined;
}
async function load(): Promise<Profile> {
    const folder = root();
    if (!folder || !trust() || !workspace.getConfiguration("noxrpc").get("allowProjectProfiles", true)) return {};
    for (const name of [".rpc", ".github-rpc"]) {
        const uri = Uri.joinPath(folder.uri, name);
        try {
            const info = await workspace.fs.stat(uri);
            if (info.size > 16384 || (info.type & 64)) return { enabled: false };
            return validate(JSON.parse(Buffer.from(await workspace.fs.readFile(uri)).toString("utf8")));
        } catch (e) {
            if ((e as { code?: string }).code === "FileNotFound") continue;
            return { enabled: false };
        }
    }
    return {};
}
export async function pureActivity(previous: SetActivity): Promise<SetActivity> {
    const config = getConfig();
    const folder = root();
    if (folder && (isExcluded(config.get(CONFIG_KEYS.Ignore.Workspaces)!, folder.uri.fsPath) || isExcluded(config.get(CONFIG_KEYS.Ignore.Workspaces)!, folder.name))) return {};
    const profile = await load();
    if (profile.enabled === false) return {};
    const privateMode = !trust() || config.get(CONFIG_KEYS.App.PrivacyMode);
    let url = github(profile.github === undefined ? workspace.getConfiguration("noxrpc").get("githubUrl") : profile.github);
    if (!privateMode && profile.github === "auto") {
        dataClass.updateGitInfo();
        const remote = dataClass.gitRemoteUrl;
        if (remote?.source === "github.com" && !isExcluded(config.get(CONFIG_KEYS.Ignore.Repositories)!, remote.toString("https").replace(/\.git$/, "")) && !isExcluded(config.get(CONFIG_KEYS.Ignore.Organizations)!, remote.owner) && !isExcluded(config.get(CONFIG_KEYS.Ignore.GitHosts)!, remote.source)) url = github("https://github.com/" + remote.owner + "/" + remote.name);
    }
    const chosen = profile.theme ?? workspace.getConfiguration("noxrpc").get("theme");
    const theme = !privateMode && isTheme(chosen) ? chosen : "pure-dark";
    const large = assets + (theme === "pure-dark" ? "keyboard.png" : theme + "-keyboard.png");
    const small = assets + (theme === "pure-dark" ? "moon.png" : theme + "-moon.png");
    return {
        details: "Idling",
        largeImageKey: privateMode ? large : image(profile.images?.large) ?? large,
        smallImageKey: privateMode ? small : image(profile.images?.small) ?? small,
        ...(profile.showTimestamp !== false && config.get(CONFIG_KEYS.Status.ShowElapsedTime) ? { startTimestamp: previous.startTimestamp ?? Date.now() } : {}),
        ...(!privateMode && url ? { buttons: [{ label: "GitHub", url }] } : {})
    };
}
export function registerProfiles(ctx: ExtensionContext, refresh: () => void) {
    const watcher = workspace.createFileSystemWatcher("**/{.rpc,.github-rpc}");
    ctx.subscriptions.push(watcher, watcher.onDidChange(refresh), watcher.onDidCreate(refresh), watcher.onDidDelete(refresh),
        workspace.onDidChangeWorkspaceFolders(refresh),
        commands.registerCommand("noxrpc.reloadProfile", refresh),
        commands.registerCommand("noxrpc.selectTheme", async () => {
            const theme = await window.showQuickPick([...themes]);
            if (theme) await workspace.getConfiguration("noxrpc").update("theme", theme, ConfigurationTarget.Global);
        }),
        commands.registerCommand("noxrpc.createProfile", async () => {
            const folder = root();
            if (!folder || !trust()) return void window.showWarningMessage("Open a trusted project first.");
            const uri = Uri.joinPath(folder.uri, ".rpc");
            try { await workspace.fs.stat(uri); } catch (e) {
                if ((e as { code?: string }).code !== "FileNotFound") throw e;
                await workspace.fs.writeFile(uri, Buffer.from(JSON.stringify({version:1,enabled:true,theme:"pure-dark",github:"",showTimestamp:true}, null, 2)));
            }
            await window.showTextDocument(await workspace.openTextDocument(uri));
        }));
    const trusted = workspace as typeof workspace & { onDidGrantWorkspaceTrust?: (fn: () => void) => {dispose(): void} };
    if (trusted.onDidGrantWorkspaceTrust) ctx.subscriptions.push(trusted.onDidGrantWorkspaceTrust(refresh));
}
