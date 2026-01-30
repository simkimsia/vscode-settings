# Changelog

All notable changes to this project will be documented in this file.

## [2026-01-18]

### Added

- Created master `settings.json` with unified configuration for VS Code, Cursor, and Antigravity.
- Established symbolic links for:
  - `~/Library/Application Support/Antigravity/User/settings.json`
  - `~/Library/Application Support/Code/User/settings.json`
  - `~/Library/Application Support/Cursor/User/settings.json`
- Added comprehensive `README.md` with setup and reload instructions.

### Changed

- **Markdown Configuration**: Enhanced `[markdown]` settings to include:
  - `editor.defaultFormatter`: `DavidAnson.vscode-markdownlint`
  - `editor.formatOnSave`: `true`
  - `editor.formatOnPaste`: `true`
  - `source.fixAll.markdownlint`: Enabled via `codeActionsOnSave` to ensure auto-fixing.

### Fixed

- Resolved issue where Markdown formatting was not triggered on save due to missing symlink connection to the master settings file.
