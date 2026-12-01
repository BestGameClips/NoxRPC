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
NoxRPC uses its dedicated public Discord application ID, 1577265839630057503. No configuration, bot token or client secret is needed.

## Themes and updates
Use NoxRPC: Select Default Theme or set `theme` in your project profile to pure-dark, cyber-blue, purple-night or terminal. The project choice overrides the global setting. Automatic release checks offer installation after explicit confirmation. NoxRPC downloads the official VSIX and SHA-256 checksum, verifies the download, and invokes VS Code's extension installer. Reload VS Code to activate the update. If installation fails, use GitHub Releases manually. For native automatic installation, publish to a supported extension marketplace under your own publisher account.

To release: update package and lockfile versions and CHANGELOG.md, merge reviewed code into main, then create a matching vX.Y.Z tag. The release workflow packages the VSIX and publishes notes and a checksum. Do not tag an untested build.
