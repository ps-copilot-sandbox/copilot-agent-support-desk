# 📚 Exercise 01: Agent client

Delegate work to cloud and local agents to improve ticket triage in Support Desk.

**Exercises:** **[01 Agent client](01-agent-client.md)** · [02 Create your agent](02-create-your-agent.md) · [03 Teach the repo](03-teach-the-repo.md) · [04 Extend](04-extend.md) · [05 Ship the app](05-ship-the-app.md) · [Start page](../README.md#workshop-exercises)

- **Time:** 20 minutes.
- **You finish with:** 
  - A priority-count issue delegated to the cloud agent and a merge decision if its PR is ready
  - A print-ready ticket view, reviewed
  - Status-summary filters, reviewed (optional if time is limited)
  - Your reviewed local work merged through a separate pull request.

> [!TIP]
> Choose an agent based on the task and your preferred workflow. Use the CLI for terminal-based development, the app for managing and steering agents, or the IDE for working alongside an agent in your editor. 
> Regardless of which experience you choose, clearly define the task, monitor the agent’s progress, and review its changes before integrating them.

| Time | Segment | Outcome |
| --- | --- | --- |
| 0-5 | [Cloud agent](#0-5-min---cloud-agent) | A priority-count issue delegated for a pull request |
| 5-13 | [Local agents](#5-13-min---local-agents) | A print-ready ticket view, plus optional status-summary filters |
| 13-20 | [Review and merge the pull requests](#13-20-min---review-and-merge-the-pull-requests) | Local PR merged; cloud PR reviewed and merged if ready |

## 0-5 min - Cloud agent

**Business requirement:** Support leads need a quick breakdown of the queue by priority.

In your own workshop repository on GitHub, create an issue titled **Show ticket counts by priority**. Include these acceptance criteria:

- Display the count for each existing priority, including priorities with zero tickets.
- Counts represent the entire queue, regardless of active filters.
- Counts reflect changes to the underlying ticket collection.
- Preserve existing behavior and use the existing architecture; add no dependencies.
- Include relevant tests and report verification limitations in the pull request.

Assign the issue to Copilot and view the options. 
- What would you change? an optional prompt, a different model, a third party agent, or leave as is.

CHALLENGE: Add in an optional prompt for the agent. EX: `In the PR description, list each acceptance criterion and how you verified it.`

Open its session when available and observe its plan, tool activity and draft pull request. Let it work in the background.

Leave the cloud pull request open while you work on the local tasks. You'll [review it at the end of this exercise](#review-the-cloud-pull-request).

**Discuss:** 
1. Why is this task suitable for asynchronous delegation? 
2. Where does the agent execute? 
3. What must you review before merging?

**✅ Check:** The issue has the acceptance criteria and is assigned to Copilot. If cloud execution is unavailable, record that and continue with the local tasks.

## 5-13 min - Local agents

The Copilot Cloud Agent is working independently. Use local agents for the following small improvements. 

- The print view is required
- The status-summary filter is optional if time is limited. 

Watching the agent work and reviewing its diff matter more than finishing both. Keep their edits in separate files from each other.

**Use a separate local feature branch, not `main`.** In the checkout where your local agent will edit files, run:

```bash
git status
git branch --show-current
```

If you are on `main`, create a branch before asking the agent to edit:

```bash
git switch -c exercise-01-local
```

If the Copilot app already created a session branch, use that branch instead. Keep both local tasks in this same checkout and branch, separate from the cloud agent's branch. You will push this branch and merge its pull request at the end of this exercise.

### Copilot app: Print a ticket for escalation

**Business requirement:** Representatives escalating a ticket need a clean printout or PDF containing only that ticket's details.

Open the workshop checkout in the Copilot app, if available. Start a session and delegate this task in your own words:

- Add print styles that show the selected ticket's details and hide the rest of the app.
- Keep all detail fields readable with black text on a white background.
- Limit changes to `styles.css`. If markup changes are needed, stop and explain why.

Observe the agent's activity and review its changes. Use the browser's print preview to verify the result. You may use an IDE agent session or Copilot CLI instead of the app. For the CLI, open a terminal in the same feature-branch checkout, run `copilot`, and give it the task and file boundaries above. Record which client you used.

**✅ Check:** Select a ticket, open print preview, and confirm only its details are shown.

### OPTIONAL - VS Code: Filter from the status summary

> [!NOTE]
> If time allows, try this task.

**Business requirement:** Representatives want to click a status count, such as "5 Open", to see only tickets in that status.

In the same Copilot app window, select the VS Code logo on the top right corner to open the IDE. If you used the CLI or IDE for the print task, open that same feature-branch checkout in VS Code instead.

VS Code will open with the repository loaded. Open Chat and confirm Agent mode is on. Open a new session if it continues to the previous one.

First, ask the agent to inspect the rendering and filtering flow and identify the smallest safe implementation. Review its proposed file scope before approving edits.

> [!Tip]
> We’re asking Copilot to explain its plan before editing so we can catch misunderstandings early. For this exercise, check that clicking a status count will use the existing filter logic and that the plan only touches the two allowed files. If either is off, give Copilot feedback before it starts editing.

After you approve the plan, let Copilot make the edits.

Acceptance criteria:

- Make each status count in the summary clickable using the existing summary styling.
- Clicking a count applies that status filter and updates the Status dropdown.
- Clicking the active count again, or choosing "All statuses", clears the status filter.
- Show a visible active marker in the summary and expose its pressed state to assistive technology.
- Keep counts based on the full ticket queue. Preserve search and priority filtering.
- Limit changes to `src/main.js` and `src/ui/render.js`; add no dependencies or stylesheet changes.

Observe a tool call and decide whether its requested access is necessary. Review the diff and verify the filter with an active status, after clicking it again, and after choosing "All statuses". If time is short, stop after reviewing the plan and record the unfinished work.

**✅ Check (if attempted):** Click "Open" and confirm only open tickets show and the dropdown says Open. Click it again and confirm the status filter clears.

**Discuss:** 
- How does local execution differ from cloud execution in terms of workspace access, interaction, approvals and reviewing changes?

## 13-20 min - Review and merge the pull requests

### Commit your local changes

Run `git status` and `git diff` and confirm each local change stayed within its assigned files. Stage only those reviewed files, then confirm the staged list before you commit. If `git diff --staged --stat` shows any other file, unstage it with `git restore --staged <file>` and note it. Leave unreviewed work out of the commit and note anything unfinished.

```bash
node --test
git add styles.css
```

Only if you completed and reviewed the optional status-summary filter, also stage its files:

```bash
git add src/main.js src/ui/render.js
```

Confirm the staged changes, commit, and push your feature branch:

```bash
node --test
git diff --staged --stat
git commit -m "Exercise 01: agent client"
git push -u origin HEAD
```

### Merge the local pull request

On GitHub, open your workshop repository and create a pull request from the local feature branch you just pushed into `main`. This is a separate PR from the cloud agent's priority-count PR.

Review the **Files changed** tab and confirm it contains only your reviewed local work, then merge the PR.

### Review the cloud pull request

1. Open the **Show ticket counts by priority** issue and follow the link to Copilot's PR. If there's no PR yet or Copilot is still working, note the status and skip to syncing your checkout.
2. In **Files changed**, compare the diff to the issue's acceptance criteria. Confirm the changes stay in scope and check the test evidence in the PR and the **Checks** tab.
3. If there are merge conflicts, ask Copilot to resolve them on the cloud PR's branch. Review the updated diff and rerun checks before deciding whether to merge.
4. If Copilot has finished and the work meets the acceptance criteria, mark the PR **Ready for review** if needed, then select **Merge pull request**. Otherwise, leave it open and note what needs to change or be verified.

**Local fallback:** If cloud execution was unavailable and time allows, give the priority-count task and its acceptance criteria to a local agent on a separate feature branch based on the latest `main`. Review and test the changes, then commit, push, and open a PR. Apply the same review criteria before merging.

### Sync your workshop checkout

In your original workshop clone, run `git status`. If you have unfinished edits, stash them with `git stash push -u -m "Exercise 01 unfinished work"` so you can restore them later on their feature branch. Once the working tree is clean, update `main`:

```bash
git switch main
git pull --ff-only origin main
```

**✅ Check:** Your local PR is merged. You merged the priority-count PR or recorded why it remains open or unavailable. You do not need the priority-count feature to start the next exercise.

---

**Next:** [02 Create your agent](02-create-your-agent.md)
