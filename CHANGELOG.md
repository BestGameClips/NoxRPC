# Changelog

All NoxRPC releases use semantic versioning. Each release documents added, changed, fixed, removed and security-related behavior as applicable.

## [1.2.1] - Unreleased

### Fixed
- Fixed activation failure caused by intercepting the read-only, non-configurable get property of VS Code's configuration object.
- Replaced the configuration Proxy with a separate plain adapter that preserves configuration reads, updates and internal defaults.

### Upgrade
- Install this VSIX manually if version 1.2.0 cannot activate. Automatic update checks require a working extension host.

## [1.2.0] - Released

### Added
- Local profile names, optional per-project Discord application IDs and custom GitHub button labels.
- Guided project profile configuration covering identity, theme, link, timer and activation.
- Manual release workflow with automatic version, tag, release title, notes and checksum.

### Changed
- Serialized Discord connections and activity updates when switching projects.
- Project application IDs are ignored in privacy mode.
- Theme image URLs pinned to an immutable commit.

### Validation
- VSIX packaging and live Discord application switching must be verified before release.

## [1.1.0] - Development history

### Added
- Project theme picker and custom image editor.
- Example profiles for all four themes, private mode and GitHub remote detection.
- Reset Activity Timer and Show Output commands.

### Changed
- Unified command identifiers, configuration namespace, status bar and output channel under NoxRPC.
- Simplified settings to remove controls that do not affect fixed Idling presence.
- Selecting a project theme clears custom image overrides.

### Removed
- Obsolete Start Idle and Stop Idle commands; Idling remains fixed.
- Legacy VSCord command identifiers. Existing vscord settings are no longer used.

### Validation
- Compilation and live VS Code / Discord testing pending.

## [1.0.0] - Development history

### Added
- Project-specific .rpc and .github-rpc profiles with JSON validation and automatic refresh.
- Pure Dark, Cyber Blue, Purple Night and Terminal themes, including custom image overrides.
- Dedicated Discord application ID; no user configuration required.
- Automatic stable release checks on startup and every six hours, manual update checks, release notes command, and confirmed VSIX installation with SHA-256 verification.
- Tag-driven GitHub release packaging with VSIX and SHA-256 checksum.

### Changed
- Presence details are always Idling; file names, languages and project names are omitted.
- GitHub links are opt-in and project profiles are read only in trusted workspaces.
- Independent extension identity and release workflow.

### Removed
- Upstream Marketplace publication workflow and upstream Discord application ID fallback.

### Validation
- Compilation and live Discord compatibility must be verified before the first release.

## Upstream VSCord history

# Change Log

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [5.3.10] - 2026-5-28

### Changed

- Switch from esbuild to rspack
