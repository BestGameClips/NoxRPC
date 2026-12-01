import { workspace } from "vscode";
import type { ExtensionConfiguration } from "../config";

export const getApplicationId = (_config: ExtensionConfiguration) => {
    const id = workspace.getConfiguration("noxrpc").get<string>("discordApplicationId", "").trim();
    return { clientId: /^\d{17,20}$/.test(id) ? id : "" };
};
