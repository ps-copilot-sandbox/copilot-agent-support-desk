# 🏁 Exercise 05: Ship the app

Use everything from Exercises 01-04 together to add a new ticket form, fix what a walkthrough finds, and finish Support Desk.

**Exercises:** [01 Agent client](01-agent-client.md) · [02 Create your agent](02-create-your-agent.md) · [03 Teach the repo](03-teach-the-repo.md) · [04 Extend](04-extend.md) · **[05 Ship the app](05-ship-the-app.md)** · [Start page](../README.md#workshop-exercises)

**Time:** 30 minutes. **You finish with:** an app that meets the [definition of done](#definition-of-done). The prompts are starting points, and you choose the surface.

| Time | Segment | Outcome |
| --- | --- | --- |
| 0-5 | [Plan the finish](#0-5-min---plan-the-finish) | A gap list against the definition of done |
| 5-17 | [New ticket form](#5-17-min---new-ticket-form) | Create tickets with tested validation |
| 17-26 | [Walk through and fix](#17-26-min---walk-through-and-fix) | Problems found and fixed |
| 26-30 | [Ship and share](#26-30-min---ship-and-share) | Your finished app committed and pushed |

## Definition of done

- [ ] Search matches ID, title, and customer in any letter case, together with the status and priority filters.
- [ ] **Sort by** offers newest, oldest, and priority.
- [ ] Each ticket has an assignee that can be changed and filtered.
- [ ] Overdue open and in-progress tickets show an **Overdue** badge.
- [ ] **New ticket** creates a ticket with the next ID, status Open, and the current time, and selects it.
- [ ] The form rejects an empty title or customer with a message next to the field.
- [ ] Changes survive a refresh, and **Reset demo data** restores the original tickets.
- [ ] `node --test` passes, and the browser console shows no errors.
- [ ] The `support-desk-review` skill reports no findings.
- [ ] The priority summary displays accurate ticket counts by priority.
- [ ] The print view displays ticket details in a print-friendly format.

> [!Note] 
> If your cloud agent's work from Exercise 01 is still pending, document it as outstanding work and continue with the remaining checks.

## 0-5 min - Plan the finish

Choose the agent surface that fits how you want to work: Copilot CLI, the Copilot app, or your IDE's agent mode. Select **support-desk-dev** and use ask for a plan without edits. For example, in Copilot CLI, run `copilot`, select the agent with `/agent`, and press **Shift+Tab** for plan mode.

**💬 Optional starting prompt**

```text
Check this app against the definition of done in exercises/05-ship-the-app.md. For each item say done, missing, or unsure, with the file that proves it. Then plan the missing work as small steps.
```

**✅ Check:** Your plan starts with the new ticket form. If earlier features are missing, add them to the plan or see [If you fall behind](../README.md#if-you-fall-behind).

## 5-17 min - New ticket form

Your instructions, skill, and agent should keep validation in a tested pure function and labels on every field without you asking twice. Use any surface.

**💬 Optional starting prompt**

```text
Add a "New ticket" button that opens a form with title, customer, priority, and description. Put validation and ticket creation in pure functions in src/logic/ with node:test tests: title and customer are required after trimming, the new ID is one higher than the highest existing ID, status starts as Open, and createdAt and updatedAt are set to the current time as an ISO string. Pass the current time into the creation function, like updateTicket does, so tests can use a fixed value. Show errors next to the fields. Save the new ticket and select it. Run node --test.
```

**✅ Check:** A new ticket appears as `T-1013`. An empty title shows an error. After a refresh the ticket is still there.

**If something goes wrong:** The ID repeats after a refresh: compute it from the saved tickets, not a counter. Enter reloads the page: prevent the default form submit.

## 17-26 min - Walk through and fix

Use the agent surface of your choice. The Copilot app's integrated browser works well here; otherwise, use your own browser alongside Copilot CLI or your IDE. Try each item when asked and answer pass or fail.

**💬 Optional starting prompt**

```text
Run node --test. Then open http://localhost:8000 in the integrated browser and walk me through each item in the definition of done in exercises/05-ship-the-app.md, one at a time. I try it and tell you pass or fail. Then fix every fail, run node --test again, and ask me to recheck those items. Finish with the /support-desk-review skill.
```

**✅ Check:** Every definition-of-done box is ticked.

## 26-30 min - Ship and share

```bash
node --test
git add -A
git commit -m "Exercise 05: ship the app"
git push
```

Create a ticket, sort by priority, and resolve it.

**Reflect:**

1. Why did you choose this agent and surface for the work?
2. Which customizations, such as instructions, skills, the custom agent, MCP servers, or plugins, influenced its behavior? Point to one change it made because of them.

Then tell the room which Copilot capability you will use first at work, and why.

**✅ Check:** `git status` shows nothing to commit, and your fork on GitHub shows your last commit.

**Extra challenge:** Push your changes to GitHub, then create an issue and assign it to the cloud agent using the custom agent you created `support-desk-dev`. Have it implement keyboard shortcuts: `/` focuses search, `j` and `k` move between tickets, and `n` opens the New ticket form. Shortcuts should be disabled while typing in a form field. Review and merge the resulting pull request before making further local changes.

---

**Previous:** [04 Extend](04-extend.md) · **Next:** [Start page](../README.md#workshop-exercises)
