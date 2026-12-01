import { commands, window, workspace, ConfigurationTarget, type ExtensionContext } from "vscode";
import { registerProfiles } from "./profiles";
import { registerUpdates } from "./updates";
import { RPCController } from "./controller";
import { getApplicationId } from "./helpers/getApplicationId";
import { getConfig } from "./config";
import { CONFIG_KEYS } from "./constants";
import { StatusBarMode, editor } from "./editor";
import { logInfo, logError, outputChannel } from "./logger";
import { dataClass } from "./data";

const controller = new RPCController(getApplicationId(getConfig()).clientId, getConfig().get(CONFIG_KEYS.Behaviour.Debug));
const refresh = () => { void controller.sendActivity().catch(logError); };
export async function activate(ctx: ExtensionContext) {
    logInfo("NoxRPC activated.");
    const notify = (message: string) => { if (!getConfig().get(CONFIG_KEYS.Behaviour.SuppressNotifications)) void window.showInformationMessage("NoxRPC: " + message); };
    const register = (id: string, handler: () => unknown) => ctx.subscriptions.push(commands.registerCommand("noxrpc." + id, async () => {
        try { await handler(); } catch (e) { logError(e); void window.showErrorMessage("NoxRPC: operation failed. See the NoxRPC output channel."); }
    }));
    register("enable", async () => { await getConfig().update(CONFIG_KEYS.Enable, true, ConfigurationTarget.Global); await controller.enable(); notify("Presence enabled."); });
    register("disable", async () => { await getConfig().update(CONFIG_KEYS.Enable, false, ConfigurationTarget.Global); await controller.disable(); editor.setStatusBarItem(StatusBarMode.Disabled); notify("Presence disabled."); });
    register("reconnect", async () => { if (!getConfig().get(CONFIG_KEYS.Enable)) return void window.showWarningMessage("NoxRPC: enable presence first."); await controller.enable(); notify("Connected to Discord."); });
    register("disconnect", async () => { await controller.destroy(); editor.setStatusBarItem(StatusBarMode.Disconnected); notify("Disconnected from Discord."); });
    register("enablePrivacyMode", async () => { await getConfig().update(CONFIG_KEYS.App.PrivacyMode, true, ConfigurationTarget.Global); refresh(); notify("Privacy mode enabled."); });
    register("disablePrivacyMode", async () => { await getConfig().update(CONFIG_KEYS.App.PrivacyMode, false, ConfigurationTarget.Global); refresh(); notify("Privacy mode disabled."); });
    register("showOutput", () => outputChannel.show(true));
    register("resetTimer", async () => { delete controller.state.startTimestamp; await controller.sendActivity(); notify("Activity timer reset."); });
    ctx.subscriptions.push(workspace.onDidChangeConfiguration(async event => {
        if (!event.affectsConfiguration("noxrpc")) return;
        try {
            const config = getConfig();
            controller.debug = config.get(CONFIG_KEYS.Behaviour.Debug) ?? false;
            editor.updateStatusBarFromConfig();
            if (event.affectsConfiguration("noxrpc.enable")) {
                if (config.get(CONFIG_KEYS.Enable)) await controller.enable();
                else { await controller.disable(); editor.setStatusBarItem(StatusBarMode.Disabled); }
            } else refresh();
        } catch (e) { logError(e); }
    }));
    registerProfiles(ctx, refresh);
    registerUpdates(ctx);
    if (!getConfig().get(CONFIG_KEYS.Enable)) await controller.disable();
    else refresh();
    const reconnectTimer = setInterval(() => { if (controller.enabled) refresh(); }, 60000);
    ctx.subscriptions.push({dispose:()=>clearInterval(reconnectTimer)});
}
export async function deactivate() {
    editor.dispose();
    dataClass.dispose();
    await controller.destroy();
    outputChannel.dispose();
}
