/* eslint-disable @typescript-eslint/no-explicit-any */
import { type ConfigurationTarget, type WorkspaceConfiguration, workspace } from "vscode";
import { type PROBLEM_LEVEL } from "./activity";

export type FileSizeStandard = "iec" | "jedec";

interface ButtonStatus {
    enabled: boolean;
    label: string;
    url: string;
}

interface Button {
    enabled: boolean;
    active: ButtonStatus;
    idle: ButtonStatus;
    inactive: ButtonStatus;
    git: {
        active: ButtonStatus;
        idle: ButtonStatus;
        inactive: ButtonStatus;
    };
}

interface Buttons {
    button1: Button;
    button2: Button;
}

export interface ExtensionConfigurationType {
    enable: boolean;
    "app.id": string;
    "app.name": "Code" | "Visual Studio Code" | "VSCodium" | "Antigravity" | "Cursor" | "Custom";
    "app.privacyMode.enable": boolean;
    "app.whitelistEnabled": boolean;
    "app.whitelistIsBlacklist": boolean;
    "app.whitelist": string[];
    "status.details.enabled": boolean;
    "status.details.idle.enabled": boolean;
    "status.details.text.idle": string;
    "status.details.text.viewing": string;
    "status.details.text.editing": string;
    "status.details.text.debugging": string;
    "status.details.text.notInFile": string;
    "status.details.text.noWorkSpaceText": string;
    "status.state.enabled": boolean;
    "status.state.debugging.enabled": boolean;
    "status.state.idle.enabled": boolean;
    "status.state.text.idle": string;
    "status.state.text.viewing": string;
    "status.state.text.editing": string;
    "status.state.text.debugging": string;
    "status.state.text.notInFile": string;
    "status.state.text.noWorkspaceFound": string;
    "status.buttons": Buttons;
    "status.buttons.button1.enabled": boolean;
    "status.buttons.button1.active.enabled": boolean;
    "status.buttons.button1.active.label": string;
    "status.buttons.button1.active.url": string;
    "status.buttons.button1.inactive.enabled": boolean;
    "status.buttons.button1.inactive.label": string;
    "status.buttons.button1.inactive.url": string;
    "status.buttons.button1.idle.enabled": boolean;
    "status.buttons.button1.idle.label": string;
    "status.buttons.button1.idle.url": string;
    "status.buttons.button1.git.active.enabled": boolean;
    "status.buttons.button1.git.active.label": string;
    "status.buttons.button1.git.active.url": string;
    "status.buttons.button1.git.inactive.enabled": boolean;
    "status.buttons.button1.git.inactive.label": string;
    "status.buttons.button1.git.inactive.url": string;
    "status.buttons.button1.git.idle.enabled": boolean;
    "status.buttons.button1.git.idle.label": string;
    "status.buttons.button1.git.idle.url": string;
    "status.buttons.button2.enabled": boolean;
    "status.buttons.button2.active.enabled": boolean;
    "status.buttons.button2.active.label": string;
    "status.buttons.button2.active.url": string;
    "status.buttons.button2.inactive.enabled": boolean;
    "status.buttons.button2.inactive.label": string;
    "status.buttons.button2.inactive.url": string;
    "status.buttons.button2.idle.enabled": boolean;
    "status.buttons.button2.idle.label": string;
    "status.buttons.button2.idle.url": string;
    "status.buttons.button2.git.active.enabled": boolean;
    "status.buttons.button2.git.active.label": string;
    "status.buttons.button2.git.active.url": string;
    "status.buttons.button2.git.inactive.enabled": boolean;
    "status.buttons.button2.git.inactive.label": string;
    "status.buttons.button2.git.inactive.url": string;
    "status.buttons.button2.git.idle.enabled": boolean;
    "status.buttons.button2.git.idle.label": string;
    "status.buttons.button2.git.idle.url": string;
    "status.image.large.idle.key": string;
    "status.image.large.idle.text": string;
    "status.image.large.viewing.key": string;
    "status.image.large.viewing.text": string;
    "status.image.large.editing.key": string;
    "status.image.large.editing.text": string;
    "status.image.large.debugging.key": string;
    "status.image.large.debugging.text": string;
    "status.image.large.notInFile.key": string;
    "status.image.large.notInFile.text": string;
    "status.image.small.idle.key": string;
    "status.image.small.idle.text": string;
    "status.image.small.viewing.key": string;
    "status.image.small.viewing.text": string;
    "status.image.small.editing.key": string;
    "status.image.small.editing.text": string;
    "status.image.small.debugging.key": string;
    "status.image.small.debugging.text": string;
    "status.image.small.notInFile.key": string;
    "status.image.small.notInFile.text": string;
    "status.image.problems.enabled": boolean;
    "status.image.problems.text": string;
    "status.problems.enabled": boolean;
    "status.problems.text": string;
    "status.problems.countedSeverities": Array<PROBLEM_LEVEL>;
    "status.idle.enabled": boolean;
    "status.idle.check": boolean;
    "status.idle.disconnectOnIdle": boolean;
    "status.idle.resetElapsedTime": boolean;
    "status.idle.timeout": number;
    "status.showElapsedTime": boolean;
    "status.resetElapsedTimePerFile": boolean;
    "ignore.workspaces": Array<string>;
    "ignore.workspacesText": string | Record<string, string>;
    "ignore.repositories": Array<string>;
    "ignore.organizations": Array<string>;
    "ignore.gitHosts": Array<string>;
    "file.size.humanReadable": boolean;
    "file.size.standard": FileSizeStandard;
    "file.size.round": number;
    "file.size.spacer": string;
    "behaviour.additionalFileMapping": Record<string, string>;
    "behaviour.suppressNotifications": boolean;
    "behaviour.suppressRpcCouldNotConnect": boolean;
    "behaviour.statusBarAlignment": "Right" | "Left";
    "behaviour.debug": boolean;
}

// Created by hayper1919, you may use it inside your extension
/**
 * Represents the configuration. It is a merged view of
 *
 * - *Default Settings*
 * - *Global (User) Settings*
 * - *Workspace settings*
 * - *Workspace Folder settings* - From one of the {@link workspace.workspaceFolders Workspace Folders} under which requested resource belongs to.
 * - *Language settings* - Settings defined under requested language.
 *
 * The *effective* value (returned by {@linkcode WorkspaceConfiguration.get get}) is computed by overriding or merging the values in the following order:
 *
 * 1. `defaultValue` (if defined in `package.json` otherwise derived from the value's type)
 * 1. `globalValue` (if defined)
 * 1. `workspaceValue` (if defined)
 * 1. `workspaceFolderValue` (if defined)
 * 1. `defaultLanguageValue` (if defined)
 * 1. `globalLanguageValue` (if defined)
 * 1. `workspaceLanguageValue` (if defined)
 * 1. `workspaceFolderLanguageValue` (if defined)
 *
 * **Note:** Only `object` value types are merged and all other value types are overridden.
 *
 * Example 1: Overriding
 *
 * ```ts
 * defaultValue = 'on';
 * globalValue = 'relative'
 * workspaceFolderValue = 'off'
 * value = 'off'
 * ```
 *
 * Example 2: Language Values
 *
 * ```ts
 * defaultValue = 'on';
 * globalValue = 'relative'
 * workspaceFolderValue = 'off'
 * globalLanguageValue = 'on'
 * value = 'on'
 * ```
 *
 * Example 3: Object Values
 *
 * ```ts
 * defaultValue = { "a": 1, "b": 2 };
 * globalValue = { "b": 3, "c": 4 };
 * value = { "a": 1, "b": 3, "c": 4 };
 * ```
 *
 * *Note:* Workspace and Workspace Folder configurations contains `launch` and `tasks` settings. Their basename will be
 * part of the section identifier. The following snippets shows how to retrieve all configurations
 * from `launch.json`:
 *
 * ```ts
 * // launch.json configuration
 * const config = workspace.getConfiguration('launch', vscode.workspace.workspaceFolders[0].uri);
 *
 * // retrieve values
 * const values = config.get('configurations');
 * ```
 *
 * Refer to [Settings](https://code.visualstudio.com/docs/getstarted/settings) for more information.
 */
export type WorkspaceConfigurationWithType<Configuration extends Record<string, any>> = {
    /**
     * Return a value from this configuration.
     *
     * @param section Configuration name, supports _dotted_ names.
     * @return The value `section` denotes or `undefined`.
     */
    get<T, S extends keyof Configuration | (string & Record<never, never>)>(
        section: S
    ): (S extends keyof Configuration ? Configuration[S] : T) | undefined;

    /**
     * Return a value from this configuration.
     *
     * @param section Configuration name, supports _dotted_ names.
     * @param defaultValue A value should be returned when no value could be found, is `undefined`.
     * @return The value `section` denotes or the default.
     */
    get<
        T,
        S extends keyof Configuration | (string & Record<never, never>),
        R = S extends keyof Configuration ? Configuration[S] : T
    >(
        section: S,
        defaultValue: R
    ): R;

    /**
     * Check if this configuration has a certain value.
     *
     * @param section Configuration name, supports _dotted_ names.
     * @return `true` if the section doesn't resolve to `undefined`.
     */
    has<S extends keyof Configuration | (string & Record<never, never>)>(section: S): boolean;

    /**
     * Retrieve all information about a configuration setting. A configuration value
     * often consists of a *default* value, a global or installation-wide value,
     * a workspace-specific value, folder-specific value
     * and language-specific values (if {@link WorkspaceConfiguration} is scoped to a language).
     *
     * Also provides all language ids under which the given configuration setting is defined.
     *
     * *Note:* The configuration name must denote a leaf in the configuration tree
     * (`editor.fontSize` vs `editor`) otherwise no result is returned.
     *
     * @param section Configuration name, supports _dotted_ names.
     * @return Information about a configuration setting or `undefined`.
     */
    inspect<
        T,
        S extends keyof Configuration | (string & Record<never, never>),
        R = S extends keyof Configuration ? Configuration[S] : T
    >(
        section: S
    ):
        | {
              key: S;

              defaultValue?: R;
              globalValue?: R;
              workspaceValue?: R;
              workspaceFolderValue?: R;

              defaultLanguageValue?: R;
              globalLanguageValue?: R;
              workspaceLanguageValue?: R;
              workspaceFolderLanguageValue?: R;

              languageIds?: string[];
          }
        | undefined;

    /**
     * Update a configuration value. The updated configuration values are persisted.
     *
     * A value can be changed in
     *
     * - {@link ConfigurationTarget.Global Global settings}: Changes the value for all instances of the editor.
     * - {@link ConfigurationTarget.Workspace Workspace settings}: Changes the value for current workspace, if available.
     * - {@link ConfigurationTarget.WorkspaceFolder Workspace folder settings}: Changes the value for settings from one of the {@link workspace.workspaceFolders Workspace Folders} under which the requested resource belongs to.
     * - Language settings: Changes the value for the requested languageId.
     *
     * *Note:* To remove a configuration value use `undefined`, like so: `config.update('somekey', undefined)`
     *
     * @param section Configuration name, supports _dotted_ names.
     * @param value The new value.
     * @param configurationTarget The {@link ConfigurationTarget configuration target} or a boolean value.
     *	- If `true` updates {@link ConfigurationTarget.Global Global settings}.
     *	- If `false` updates {@link ConfigurationTarget.Workspace Workspace settings}.
     *	- If `undefined` or `null` updates to {@link ConfigurationTarget.WorkspaceFolder Workspace folder settings} if configuration is resource specific,
     * 	otherwise to {@link ConfigurationTarget.Workspace Workspace settings}.
     * @param overrideInLanguage Whether to update the value in the scope of requested languageId or not.
     *	- If `true` updates the value under the requested languageId.
     *	- If `undefined` updates the value under the requested languageId only if the configuration is defined for the language.
     * @throws error while updating
     *	- configuration which is not registered.
     *	- window configuration to workspace folder
     *	- configuration to workspace or workspace folder when no workspace is opened.
     *	- configuration to workspace folder when there is no workspace folder settings.
     *	- configuration to workspace folder when {@link WorkspaceConfiguration} is not scoped to a resource.
     */
    update<S extends keyof Configuration | (string & Record<never, never>)>(
        section: S,
        value: S extends keyof Configuration ? Configuration[S] : unknown,
        configurationTarget?: ConfigurationTarget | boolean | null,
        overrideInLanguage?: boolean
    ): Thenable<void>;

    /**
     * Readable dictionary that backs this configuration.
     */
    readonly [key: string]: any;
} & WorkspaceConfiguration;

export type ExtensionConfiguration = WorkspaceConfigurationWithType<ExtensionConfigurationType>;

const internalDefaults: Record<string, unknown> = {
  "app.name": "Code",
  "app.id": "782685898163617802",
  "status.resetElapsedTimePerFile": false,
  "status.problems.enabled": false,
  "status.problems.text": "- {problems_count} {problems_pluralize} found",
  "status.problems.countedSeverities": [
    "error",
    "warning"
  ],
  "status.idle.check": false,
  "status.idle.enabled": true,
  "status.idle.disconnectOnIdle": false,
  "status.idle.resetElapsedTime": false,
  "status.idle.timeout": 0,
  "status.details.enabled": true,
  "status.details.idle.enabled": true,
  "status.details.text.idle": "Idling",
  "status.details.text.editing": "In {workspace} {problems}",
  "status.details.text.debugging": "Debugging {file_name}{file_extension}",
  "status.details.text.viewing": "In {workspace} {problems}",
  "status.details.text.notInFile": "Not in a file!",
  "status.details.text.noWorkSpaceText": "no workspace",
  "status.state.enabled": true,
  "status.state.debugging.enabled": true,
  "status.state.idle.enabled": true,
  "status.state.text.idle": "",
  "status.state.text.editing": "Working on {file_name}{file_extension}:{current_line}:{current_column}",
  "status.state.text.debugging": "Debugging: {workspace}",
  "status.state.text.viewing": "Viewing {file_name}{file_extension}",
  "status.state.text.notInFile": "",
  "status.state.text.noWorkspaceFound": "No workspace.",
  "status.image.large.idle.key": "https://raw.githubusercontent.com/LeonardSSH/vscord/main/assets/icons/idle-{app_id}.png",
  "status.image.large.idle.text": "Idling",
  "status.image.large.viewing.key": "https://raw.githubusercontent.com/LeonardSSH/vscord/main/assets/icons/{lang}.png",
  "status.image.large.viewing.text": "Viewing a {LANG} file",
  "status.image.large.editing.key": "https://raw.githubusercontent.com/LeonardSSH/vscord/main/assets/icons/{lang}.png",
  "status.image.large.editing.text": "Editing a {LANG} file",
  "status.image.large.debugging.key": "https://raw.githubusercontent.com/LeonardSSH/vscord/main/assets/icons/debugging.png",
  "status.image.large.debugging.text": "Debugging a {LANG} file",
  "status.image.large.notInFile.key": "https://raw.githubusercontent.com/LeonardSSH/vscord/main/assets/icons/idle-{app_id}.png",
  "status.image.large.notInFile.text": "",
  "status.image.small.idle.key": "https://raw.githubusercontent.com/LeonardSSH/vscord/main/assets/icons/idle.png",
  "status.image.small.idle.text": "zZz",
  "status.image.small.viewing.key": "https://raw.githubusercontent.com/LeonardSSH/vscord/main/assets/icons/{app_id}.png",
  "status.image.small.viewing.text": "{app_name}",
  "status.image.small.editing.key": "https://raw.githubusercontent.com/LeonardSSH/vscord/main/assets/icons/{app_id}.png",
  "status.image.small.editing.text": "{app_name}",
  "status.image.small.debugging.key": "https://raw.githubusercontent.com/LeonardSSH/vscord/main/assets/icons/debugging.png",
  "status.image.small.debugging.text": "{app_name}",
  "status.image.small.notInFile.key": "https://raw.githubusercontent.com/LeonardSSH/vscord/main/assets/icons/idle.png",
  "status.image.small.notInFile.text": "Snoozin...",
  "status.buttons": {
    "button1": {
      "enabled": true,
      "active": {
        "enabled": true,
        "label": "Active Label Button 1",
        "url": "https://github.com/leonardssh/vscord"
      },
      "inactive": {
        "enabled": true,
        "label": "Inactive Label Button 1",
        "url": "https://github.com/leonardssh/vscord"
      },
      "idle": {
        "enabled": true,
        "label": "Idle Label Button 1",
        "url": "https://github.com/leonardssh/vscord"
      },
      "git": {
        "active": {
          "enabled": true,
          "label": "View Repository",
          "url": "{git_url}"
        },
        "inactive": {
          "enabled": true,
          "label": "View Repository",
          "url": "{git_url}"
        },
        "idle": {
          "enabled": true,
          "label": "View Repository",
          "url": "{git_url}"
        }
      }
    }
  },
  "status.buttons.button1.enabled": true,
  "status.buttons.button1.active.enabled": false,
  "status.buttons.button1.active.label": "Active Label Button 1",
  "status.buttons.button1.active.url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "status.buttons.button1.inactive.enabled": false,
  "status.buttons.button1.inactive.label": "Inactive Label Button 1",
  "status.buttons.button1.inactive.url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "status.buttons.button1.idle.enabled": false,
  "status.buttons.button1.idle.label": "Idle Label Button 1",
  "status.buttons.button1.idle.url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "status.buttons.button1.git.active.enabled": true,
  "status.buttons.button1.git.active.label": "View Repository",
  "status.buttons.button1.git.active.url": "{git_url}",
  "status.buttons.button1.git.inactive.enabled": true,
  "status.buttons.button1.git.inactive.label": "View Repository",
  "status.buttons.button1.git.inactive.url": "{git_url}",
  "status.buttons.button1.git.idle.enabled": true,
  "status.buttons.button1.git.idle.label": "View Repository",
  "status.buttons.button1.git.idle.url": "{git_url}",
  "status.buttons.button2.enabled": false,
  "status.buttons.button2.active.enabled": false,
  "status.buttons.button2.active.label": "Active Label Button 2",
  "status.buttons.button2.active.url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "status.buttons.button2.inactive.enabled": false,
  "status.buttons.button2.inactive.label": "Inactive Label Button 2",
  "status.buttons.button2.inactive.url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "status.buttons.button2.idle.enabled": false,
  "status.buttons.button2.idle.label": "Idle Label Button 2",
  "status.buttons.button2.idle.url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "status.buttons.button2.git.active.enabled": false,
  "status.buttons.button2.git.active.label": "Git Active Label Button 2",
  "status.buttons.button2.git.active.url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "status.buttons.button2.git.inactive.enabled": false,
  "status.buttons.button2.git.inactive.label": "Git Inactive Label Button 2",
  "status.buttons.button2.git.inactive.url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "status.buttons.button2.git.idle.enabled": false,
  "status.buttons.button2.git.idle.label": "Git Idle Label Button 2",
  "status.buttons.button2.git.idle.url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "file.size.round": 2,
  "file.size.spacer": " ",
  "behaviour.additionalFileMapping": {},
  "file.size.humanReadable": true,
  "file.size.standard": "iec",
  "enabled": true
};
export const getConfig = (): ExtensionConfiguration => {
    const config = workspace.getConfiguration("noxrpc");
    // VS Code returns a frozen configuration object. Wrap a separate plain
    // object instead of intercepting non-configurable properties on that object.
    return {
        get: (key: string, fallback?: unknown) =>
            Object.prototype.hasOwnProperty.call(internalDefaults, key)
                ? internalDefaults[key]
                : config.get(key, fallback),
        has: (key: string) => Object.prototype.hasOwnProperty.call(internalDefaults, key) || config.has(key),
        inspect: config.inspect.bind(config),
        update: config.update.bind(config)
    } as ExtensionConfiguration;
};
