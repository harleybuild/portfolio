---
title: "2026 AI Agent Permission Self-Check Handbook"
description: "Companion checklist for episode 01 of Lao Lei's AI Annual Review: three questions before delegating, plus permission checks for iOS, Android, macOS, Windows and mainstream AI tools."
pubDatetime: 2026-12-18T16:10:00Z
tags: ["ai", "agent", "security", "annual-review"]
draft: false
---
Video: [Bilibili](https://www.bilibili.com/video/BV1zkUYzYEMi/) · [YouTube](https://youtu.be/nbMvp4T1ADg)


This is the companion checklist for episode 01 of my 2026 AI Annual Review series.

This year we stuffed more AI tools into our phones and computers than ever, from local automation scripts in January to system-level agents by December, and the permissions kept getting wider. Following the minimum-permission principle, I went through iOS, Android, macOS, Windows and the AI tools people actually use. You do not need to fix everything at once. Pick the devices and apps you use and turn off what they do not need.

## Three questions before you delegate

**What can it see?** If the job is ordering coffee or editing a spreadsheet, it does not need your whole screen and chat history.

**Am I handing over a room card or the whole keyring?** Prefer official connectors (MCP, vendor integrations) or an isolated cloud environment over your account password and top-level system access.

**Will it stop before the irreversible step?** Spending money, sending messages, deleting files: the final confirmation should always be yours.

The episode's conclusion, for the record: simulated-tap agents (151 major apps moved to block them by late 2026) are fragile, so use them with care. Local agents with full system access should not be treated as all-powerful butlers. Prefer official interfaces with clear boundaries, or isolation.

## iOS

- Third-party model extensions: Settings, Apple Intelligence and Siri, Extensions. Turn on the confirm-request option for Qianwen or ChatGPT.
- Photos and contacts: limited access instead of full. Calendar: add-only is enough for scheduling.
- Clipboard: Settings, Apps, the AI app, Paste from Other Apps. Set to Ask or Deny. Manual paste still works.
- AI keyboards: turn off Allow Full Access unless you fully trust the vendor.
- Shortcuts automations: enable Ask Before Running.

## Android

- Accessibility services are the big one: turn them all off, re-enable only while a tool runs.
- Overlay permission: clean out old scripts and plugins.
- Notification access: never give it to non-system AI tools. It reads your SMS codes and bank alerts.
- Clipboard read alerts: turn them on.
- Auto-start and background residency: off for anything you do not use daily.

## macOS

Under System Settings, Privacy and Security:

- Accessibility: whoever has it can type and click for you. Uncheck agents you no longer use.
- Screen and system audio recording: keep only tools that truly need to see your screen.
- Full Disk Access: most chat and office assistants never need it. Watch out: if Terminal or iTerm2 has it, CLI agents you run there inherit it.
- Automation: stop AI tools from controlling Mail, Messages and Finder.
- Login Items and Extensions: clean out resident agent daemons.

## Windows

- Keep UAC at the default level, never drag it to the bottom.
- Controlled Folder Access is off by default and frequently blocks Word, Photoshop, games and dev tools. Enable it only if you will maintain the allowlist; otherwise rely on sync and backups.
- The file-system privacy toggle only governs Microsoft Store apps. It does nothing against .exe programs, Python scripts or desktop agents. Run risky local agents in Windows Sandbox, a VM or Docker, and not as administrator.
- Disable unused agents in Task Manager startup apps, and clean stale credentials in Credential Manager.

## Tools

- WorkBuddy: Plan mode by default, cloud isolation for risky jobs.
- Qianwen: check Taobao and Alipay bindings, keep manual payment confirmation.
- Doubao: its phone system agent shut down on 2026-12-14. Desensitize contracts and bills before uploading.
- AutoGLM and cloud phones: treat them as spare devices. Never keep your main WeChat or banking app logged in.
- Feishu and DingTalk assistants: test in a small group first, human confirmation before company-wide sends, knowledge bases scoped by project.
- Gemini Agent: keep confirmations on sensitive actions, do not bind your main card.
- Claude Desktop: mount one folder, not your whole home directory. Keep tool-call confirmations.
- ChatGPT connectors: unlink idle drive and mailbox bindings.
- Browser agents such as Grok Bot and Muse: run them in a separate browser profile.
- Browser extensions: site access on click, not on all sites.
- OpenClaw: directory allowlist, Docker if you can, never full-power on the host.
- Cursor and Copilot: no unconditional auto-run. Dangerous commands stay manual.
- Claude Code: start in the project root, skip the skip-permissions flag.
- MCP servers: read-only database accounts, monthly caps on API keys, nothing hardcoded.

## Quarterly OAuth cleanup

Every two or three months: WeChat, Alipay and Taobao authorization management; Google third-party access; Sign in with Apple; GitHub, Feishu and email tokens. Revoke what you no longer run.

That is the handbook. Twelve episodes, twelve film frames. We light them up one by one.
