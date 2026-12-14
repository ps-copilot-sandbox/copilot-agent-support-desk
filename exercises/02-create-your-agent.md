# 🤖 Exercise 02: Create your agent

Learn how to create a custom agent for the Support Desk app.

**Exercises:** [01 Agent client](01-agent-client.md) · **[02 Create your agent](02-create-your-agent.md)** · [03 Teach the repo](03-teach-the-repo.md) · [04 Extend](04-extend.md) · [05 Ship the app](05-ship-the-app.md) · [Start page](../README.md#workshop-exercises)

**Time:** 25 minutes. **You finish with:** a `support-desk-dev` custom agent, ticket sorting, and a review decision.

## 0-20 min - Custom agent

❗❗❗❗**PULL FROM MAIN** to get the latest changes.❗❗❗❗

**Business requirement:** Representatives need to sort tickets so they can prioritize urgent or older work. The team also wants a repeatable way to ensure new features follow its engineering conventions.

**Challenge:** Create a custom agent that understands the Support Desk application's engineering conventions. These include patterns already established in the codebase and team-specific expectations that may not be documented but are known among developers on the team.

You'll identify these conventions, create a custom agent, and delegate a development task to validate its behavior.

### Step 1: Find the key elements of the app (0-5 min)

**💬 Copy-ready Copilot prompt**

```text
Analyze the Support Desk application and identify its existing engineering conventions. Focus on:
- Application architecture and separation of responsibilities
- Business logic and data handling
- Shared values and constants
- Security and accessibility patterns
- Testing conventions

Reference the files where these patterns are established. Do not modify any files.
```

Review the findings and document the conventions you want your custom agent to follow.

Next, consider what additional knowledge a developer on your team would have that an agent might not discover by inspecting the codebase.

For example, your team has the following expectations:
- Some support representatives work through the ticket queue without touching a mouse. All new interactive controls must support keyboard navigation.
- All new functionality must be covered by unit tests that follow the application's existing testing conventions. Changes to existing functionality must include updates to the relevant tests.

Combine these team-specific expectations with the engineering conventions you discovered in the codebase. You'll use these to define your custom agent's instructions.

### Step 2: Write the profile (5-12 min)

Create `.github/agents/support-desk-dev.agent.md` and fill in this template. Your rules from Step 1 go under **Conventions** and **Workflow**. Replace every `<...>` placeholder with your own words. Delete any line that doesn't apply.

```md
---
name: support-desk-dev
description: <One sentence: what this agent does and when to choose it.>
tools: [<only the tools it needs to read, search, edit and run tests>]
---

You are <role> working on <application>.

## Conventions
- <Where business logic lives and where it must not go.>
- <How ticket text is rendered safely.>
- <Where shared values such as statuses and priorities come from.>
- <How controls stay accessible.>

## Workflow
- <What to inspect before proposing a change.>
- <How to test and verify a change.>

## Boundaries
- <What is outside the agent's scope.>
- <What it must stop and ask about first.>

## When you finish
- <What it reports back to you.>
```

### Step 3: Use the agent (12-20 min)

Start a fresh session with your custom agent using either option:

| Option | How to select the agent |
| --- | --- |
| **Copilot app** | Start a session and choose `support-desk-dev`. If not shown, add the agent file to path `~/.copilot/agents` to use universally. |
| **Copilot CLI** | Start a new `copilot` session from the repository root and run `/agent`, then choose `support-desk-dev` (or start with `copilot --agent=support-desk-dev` if supported by your installed version). |
| **VS Code** | Start a new chat in the Chat view and choose `support-desk-dev` from the agent picker. If it isn't listed, confirm the file is saved in `.github/agents/` and reload the window. |

**💬 Copy-ready Copilot prompt**

```text
Implement ticket sorting in Support Desk:
- Newest first by default, oldest first as an option, and priority order using the application's existing priority values, with newest first as the tie-breaker.
- Sorting must work alongside existing filters and must not mutate the source ticket collection.
- Add a usable sorting control and relevant tests.
```

Review the agent's output, tool use and diff. Run `node --test` and verify sorting in the browser if implemented. Identify one instruction the agent followed and one that could be clearer. Refine the profile and, if time permits, test the revised instruction in a fresh session using a small read-only review task.

**✅ Check:** Sorting supports all three choices: works with filters, preserves the source ticket collection, and has relevant tests.

**Discuss:** 
- What does the custom agent provide that a one-off prompt does not? 
- Which responsibilities should remain with the developer?

## 20-25 min - Review, refine, and push

1. **Find one example.** Look at the agent’s output or diff. Which instruction did it follow or miss? Point to something specific.
2. **Refine one rule.** Make an instruction easier to follow and verify. For example, change “Keep controls accessible” to “Check that every new queue control can be reached with Tab, operated from the keyboard, and has a visible focus indicator.”
3. **Save your work.** Commit and push your updated agent profile and any reviewed sorting changes. If sorting is unfinished, note what remains. You don’t need to finish the feature to complete this exercise.

**✅ Check:** You can point to one example from the agent’s work and explain why you revised an instruction.

### Completion checkpoint

- [ ] Create and evaluate the `support-desk-dev` custom agent.
- [ ] Review the custom agent's tool activity and sorting diff.
- [ ] Refine one rule based on what the agent followed or missed.
- [ ] Use the diff and test evidence to explain what sorting changes you would keep or ask the agent to revise.

Feature completion is secondary to demonstrating the agent learning objectives. Save reviewed changes:

```bash
node --test
git add -A
git commit -m "Exercise 02: create your agent"
git push
```

**Extra challenge:** Refine `support-desk-dev` based on what it did well or missed, then start a fresh session to implement another small feature. Evaluate whether the agent follows your revised instructions.

**💬 Copy-ready Copilot prompt**

```text
Add a “Clear filters” button to the ticket queue. It should clear the search text and reset the status and priority filters to “All,” without changing the selected sort order or modifying saved tickets.
```

---

**Next:** [03 Teach the repo](03-teach-the-repo.md)