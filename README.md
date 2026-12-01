# NoxRPC

Privacy-first fork of [VSCord](https://github.com/LeonardSSH/vscord), MIT license.

Install the VSIX from Actions > Build NoxRPC > Artifacts. Disable original VSCord first. Use desktop Discord.

Create `.rpc` or `.github-rpc` in the workspace root (first takes priority). Only trusted workspaces are read. Example:

```json
{
  "version": 1,
  "enabled": true,
  "github": "https://github.com/BestGameClips",
  "showTimestamp": true
}
```

Use `github: "auto"` only if you intend to publicly expose the repository URL, even for private repositories. Empty string hides the button. Optional `images.large` and `images.small` accept HTTPS URLs from supported GitHub or Discord image hosts. The visible details are always Idling. Use NoxRPC: Create Project Profile or Reload Project Profile. In a multi-root workspace the active file chooses the profile. Invalid profiles disable presence. The fallback has no link unless `noxrpc.githubUrl` is set in user settings.

Discord may display its own application name and activity labels. No marketplace publishing configured.

## Discord application
Create your own application at https://discord.com/developers/applications and put its public Application ID in user settings under `noxrpc.discordApplicationId`. No bot token or client secret is needed. Presence is disabled until a valid ID is configured.

## Themes and updates
Use NoxRPC: Select Default Theme or set `theme` in your project profile to pure-dark, cyber-blue, purple-night or terminal. The project choice overrides the global setting. Automatic release checks notify users; installation of a GitHub VSIX requires user action. For native automatic installation, publish to a supported extension marketplace under your own publisher account.

To release: update package and lockfile versions and CHANGELOG.md, merge reviewed code into main, then create a matching vX.Y.Z tag. The release workflow packages the VSIX and publishes notes and a checksum. Do not tag an untested build.
