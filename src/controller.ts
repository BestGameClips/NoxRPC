import { Client, type SetActivity } from "@xhayper/discord-rpc";
import { workspace } from "vscode";
import { load, pureActivity } from "./profiles";
import { getApplicationId } from "./helpers/getApplicationId";
import { getConfig } from "./config";
import { CONFIG_KEYS } from "./constants";
import { editor, StatusBarMode } from "./editor";
import { logError, logInfo } from "./logger";

export class RPCController {
    state: SetActivity = {};
    enabled: boolean;
    debug: boolean;
    private client?: Client;
    private currentId = "";
    private queue: Promise<unknown> = Promise.resolve();
    private generation = 0;
    constructor(_clientId: string, debug = false) {
        this.debug = debug;
        this.enabled = !!getConfig().get(CONFIG_KEYS.Enable);
    }
    private enqueue<T>(fn: () => Promise<T>): Promise<T> {
        const task = this.queue.then(fn, fn);
        this.queue = task.catch(logError);
        return task;
    }
    private async close() {
        const old = this.client;
        this.client = undefined;
        this.currentId = "";
        if (old) {
            try { await old.user?.clearActivity(process.pid); } catch {}
            try { await old.destroy(); } catch {}
        }
    }
    async sendActivity() {
        const ticket = ++this.generation;
        return this.enqueue(async () => {
            if (!this.enabled || ticket !== this.generation) return;
            const config = getConfig();
            const profile = await load();
            const privateMode = !workspace.isTrusted || config.get(CONFIG_KEYS.App.PrivacyMode);
            const id = !privateMode && profile.applicationId ? profile.applicationId : getApplicationId(config).clientId;
            const next = await pureActivity(this.state, profile);
            if (!this.enabled || ticket !== this.generation) return;
            if (!Object.keys(next).length) { await this.close(); this.state = {}; return; }
            if (!this.client || this.currentId !== id || !this.client.isConnected) {
                await this.close();
                if (!this.enabled || ticket !== this.generation) return;
                editor.setStatusBarItem(StatusBarMode.Pending);
                const client = new Client({clientId:id});
                this.client = client;
                this.currentId = id;
                client.on("debug", (...data) => { if (this.debug) logInfo(...data); });
                client.on("disconnected", () => { if (this.client === client) editor.setStatusBarItem(StatusBarMode.Disconnected); });
                try { await client.login(); } catch (e) { await this.close(); editor.setStatusBarItem(StatusBarMode.Disconnected); throw e; }
            }
            if (!this.enabled || ticket !== this.generation) return;
            const user = this.client?.user;
            if (!user) return;
            const list = config.get(CONFIG_KEYS.App.Whitelist) ?? [];
            if (config.get(CONFIG_KEYS.App.WhitelistEnabled) && (list.includes(user.id) === !!config.get(CONFIG_KEYS.App.whitelistIsBlacklist))) {
                await user.clearActivity(process.pid); return;
            }
            this.state = next;
            await user.setActivity({...next,instance:true},process.pid);
            editor.setStatusBarItem(StatusBarMode.Succeeded);
        });
    }
    async enable() { this.enabled = true; await this.sendActivity(); }
    async login() { this.enabled = true; await this.sendActivity(); }
    async disable() {
        this.enabled = false; ++this.generation;
        await this.enqueue(async () => { await this.close(); this.state = {}; });
    }
    async destroy() { await this.disable(); }
}
