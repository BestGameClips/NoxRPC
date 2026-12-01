# Changelog

All NoxRPC releases use semantic versioning. Each release documents added, changed, fixed, removed and security-related behavior as applicable.

## [1.0.0] - Unreleased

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
