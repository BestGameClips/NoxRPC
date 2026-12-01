# NoxRPC

Privacy-first Discord Rich Presence for Visual Studio Code. A fork of [VSCord](https://github.com/LeonardSSH/vscord), distributed under the MIT license.

## Installation

Download the VSIX from GitHub Releases or a successful Actions build. Disable the original VSCord extension before installing. Use the Discord desktop application. NoxRPC uses its dedicated public Discord application ID; no token or secret is required.

## Commands

Open the Command Palette and search for NoxRPC.

| Command | Purpose |
| --- | --- |
| NoxRPC: Enable Presence | `noxrpc.enable` |
| NoxRPC: Disable Presence | `noxrpc.disable` |
| NoxRPC: Reconnect to Discord | `noxrpc.reconnect` |
| NoxRPC: Disconnect from Discord | `noxrpc.disconnect` |
| NoxRPC: Enable Privacy Mode | `noxrpc.enablePrivacyMode` |
| NoxRPC: Disable Privacy Mode | `noxrpc.disablePrivacyMode` |
| NoxRPC: Show Output | `noxrpc.showOutput` |
| NoxRPC: Reset Activity Timer | `noxrpc.resetTimer` |
| NoxRPC: Create Project Profile | `noxrpc.createProfile` |
| NoxRPC: Edit Project Profile | `noxrpc.editProfile` |
| NoxRPC: Reload Project Profile | `noxrpc.reloadProfile` |
| NoxRPC: Select Default Theme | `noxrpc.selectTheme` |
| NoxRPC: Select Project Theme | `noxrpc.selectProjectTheme` |
| NoxRPC: Configure Project Images | `noxrpc.customImages` |
| NoxRPC: Check for Updates | `noxrpc.checkUpdates` |
| NoxRPC: View Release Notes | `noxrpc.releaseNotes` |

## Project profiles

Place .rpc or .github-rpc in the root of a trusted workspace. If both exist, .rpc takes priority. The active editor selects the profile in a multi-root workspace. See [examples](examples/README.md).

Set the global theme with Select Default Theme, or use Select Project Theme to edit the current project's profile. Selecting a project theme clears custom image overrides so the selected artwork is visible. Configure Project Images supports HTTPS URLs from approved GitHub and Discord image hosts.

The only custom presence text is Idling. The Discord application name, timer and optional GitHub button are separate. GitHub links are opt-in. Use auto only if you explicitly intend to disclose the current repository URL, including private repository names.

## Updates

Stable releases are checked at startup and every six hours. Installation requires confirmation, downloads the VSIX from this repository, verifies SHA-256, installs through VS Code and offers a reload. Manual installation remains available.

## Release process

Update package and lockfile versions and CHANGELOG.md, validate the build, merge into main, and create a matching vX.Y.Z tag. The release workflow packages the VSIX, checksum and release notes.

## Profile identity

Use NoxRPC: Configure Project Profile to set all profile fields through prompts. The optional name is local only. An optional applicationId switches to a separate Discord application; its name is configured in the Discord Developer Portal. Omit applicationId to use the dedicated NoxRPC ID. Privacy mode ignores the project application ID. buttonLabel customizes the GitHub button (1–32 characters).

## One-click release

After merging reviewed code to main, open Actions > Publish NoxRPC release > Run workflow, select main and confirm. The version is taken from package.json, notes from CHANGELOG.md, and the workflow builds and publishes the matching tag, VSIX and checksum. Existing releases are not overwritten. Update package.json, package-lock.json and CHANGELOG.md before each new version. No release is published from an unmerged branch.
