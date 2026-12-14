# 🔌 Exercise 04: Extend

Connect Copilot to tools outside the editor: the GitHub MCP server to read a feature request, a plugin with test-driven development agents, and the Copilot app's integrated browser to check the result.

**Exercises:** [01 Agent client](01-agent-client.md) · [02 Create your agent](02-create-your-agent.md) · [03 Teach the repo](03-teach-the-repo.md) · **[04 Extend](04-extend.md)** · [05 Ship the app](05-ship-the-app.md) · [Start page](../README.md#workshop-exercises)

**Time:** 30 minutes. **You finish with:** the `testing-automation` plugin and an overdue badge built test first from a GitHub issue.

> [!IMPORTANT]
> **Access:** Nothing here uses npm or a CDN. The GitHub MCP server is built into Copilot CLI and uses your GitHub sign-in. The plugin installs from `github/awesome-copilot` on GitHub. Your organization can restrict MCP servers and plugins, so each segment has a fallback. Read every tool approval, and approve it for this session only unless you are sure.

| Time | Segment | Outcome |
| --- | --- | --- |
| 0-8 | [Read an issue with MCP](#0-8-min---read-an-issue-with-mcp) | Acceptance criteria and test cases from GitHub |
| 8-24 | [Build it test first with a plugin](#8-24-min---build-it-test-first-with-a-plugin) | Overdue rule and badge, tests first |
| 24-30 | [Check it in the browser](#24-30-min---check-it-in-the-browser) | The app in the integrated browser |

## 0-8 min - Read an issue with MCP

MCP, the Model Context Protocol, extents what an agent can do with extra context and tools. Copilot CLI ships with the GitHub MCP server, read-only by default, so there is nothing to install.

1. On GitHub.com, create this issue in your `copilot-agent-support-desk` fork. Do not assign it.

   ```text
   Title: Flag overdue tickets

   Open and in-progress tickets are overdue when their age is past the response target for their priority: urgent 1 hour, high 4 hours, normal 24 hours, low 72 hours. Waiting and resolved tickets are never overdue. Show an "Overdue" badge in the list and the detail panel. Keep the targets in src/config.js and the rule in a pure, tested function in src/logic/.
   ```

2. Start `copilot`, run `/mcp list`, and confirm the GitHub server is listed. Paste the prompt and approve the GitHub tool for this session.

**💬 Copy-ready Copilot prompt**

```text
Use the GitHub MCP server to read the open issue "Flag overdue tickets" in my copilot-agent-support-desk fork. List its acceptance criteria and propose node:test cases for each, including the exact boundary at each target. Do not change any files.
```

**✅ Check:** The answer shows a GitHub MCP tool call and test cases such as "urgent at 59 minutes is not overdue".

**If something goes wrong:** The server is missing or blocked by policy: paste the issue text into the prompt instead.

## 8-24 min - Build it test first with a plugin

A plugin packages agents, skills, hooks, MCP servers, and more behind one install. The `testing-automation` plugin from the awesome-copilot marketplace (built into Copilot CLI) adds three agents: **TDD Red Phase** (`testing-automation:tdd-red`, failing tests), **TDD Green Phase** (`testing-automation:tdd-green`, make them pass), and **TDD Refactor Phase** (`testing-automation:tdd-refactor`).

1. In a terminal outside Copilot:

   ```bash
   copilot plugin install testing-automation@awesome-copilot
   copilot plugin list
   ```

2. Start a new `copilot` session, run `/agent`, select **TDD Red Phase - Write Failing Tests First**, and paste the first prompt. Run `!node --test` and confirm the new tests fail.
3. Run `/agent`, select **TDD Green Phase - Make Tests Pass Quickly**, and paste the second prompt.

   To start a session with an agent already selected, run `copilot --agent=testing-automation:tdd-red`. The short name `tdd-red` does not work.

**💬 Copy-ready Copilot prompt FIRST PROMPT**

```text
Use the GitHub MCP server to read the issue "Flag overdue tickets". Write failing node:test tests in src/logic/sla.test.js for an isOverdue(ticket, now) function in src/logic/sla.js that follows the issue, including the boundary at each target. Pure functions only. Do not write the implementation.
```

**💬 Copy-ready Copilot prompt SECOND PROMPT**

```text
Make the tests in src/logic/sla.test.js pass with the smallest implementation in src/logic/sla.js, with the targets in src/config.js. Then show an "Overdue" badge in the ticket list and detail panel for overdue tickets. Run node --test.
```

**✅ Check:** `node --test` passes. With fresh demo data, T-1005, T-1006, T-1008, T-1010, and T-1011 show **Overdue**. T-1003 is seeded exactly at its 1-hour target, so it may not show yet. Older saved tickets can show more. Set one to **Resolved** and its badge disappears.

**If something goes wrong:** Plugin agents are not in `/agent`: start a new session. Install is blocked: do both steps with plain prompts, tests first. The red agent writes the implementation: delete it and say "Tests only. They must fail."

## 24-30 min - Check it in the browser

The Copilot app has an integrated browser that shows a live page next to the chat, and the agent can use it too. Canvases can add more side panels like this. In the Copilot app, open a session on `support-desk` and paste:

**💬 Copy-ready Copilot prompt**

```text
Open http://localhost:8000 in the integrated browser. Check that overdue tickets show an "Overdue" badge and that resolved tickets never do. Tell me what you see.
```

**✅ Check:** The app appears in a side panel, and you can select a ticket there. If it is empty, check that the server is still running. No Copilot app? Use your own browser.

**Choose the customization.** For each Support Desk need, say whether you would use MCP, a plugin, a skill, or an extension, and why:

1. The agent must read tickets from your company's real ticketing system.
2. Your team wants to share the TDD agents and the `support-desk-review` skill as one install.
3. Leads want a triage board panel that they and the agent both work in.

**✅ Check:** You picked MCP, plugin, and extension, and can explain why a shared panel is an extension rather than an MCP tool.

Before you commit, ask Copilot: `/support-desk-review review my changes for the overdue badge.` Fix any finding.

Then commit your work:

```bash
node --test
git add -A
git commit -m "Exercise 04: extend"
git push
```

## Extra challenges

- **Write back to GitHub:** open terminal and paste `copilot -i "Review my local changes and draft a short GitHub issue comment explaining what changed and why. Don't edit files or post the comment."` to start an interactive copilot CLI session.
- **Build a canvas:** in the Copilot app, run `/create-canvas` to make a "Triage board" extension in `.github/extensions/` that groups tickets by status. No packages.

---

**Previous:** [03 Teach the repo](03-teach-the-repo.md) · **Next:** [05 Ship the app](05-ship-the-app.md)
