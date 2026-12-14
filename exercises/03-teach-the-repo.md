# 📚 Exercise 03: Teach the repo

Teach Copilot how Support Desk works: learned context, project-wide context, rules for UI files, and a reusable review skill. Then add an assignee and review it with that skill.

**Exercises:** [01 Agent client](01-agent-client.md) · [02 Create your agent](02-create-your-agent.md) · **[03 Teach the repo](03-teach-the-repo.md)** · [04 Extend](04-extend.md) · [05 Ship the app](05-ship-the-app.md) · [Start page](../README.md#workshop-exercises)

**Time:** 35 minutes. **You finish with:** Copilot Memory, repository instructions, UI path instructions, a `support-desk-review` skill, and a reviewed ticket assignee.

> [!TIP]
> Use **repository instructions** for simple guidance relevant to almost every task, **path instructions** for rules that apply to matching files, and a **skill** for detailed task-specific instructions Copilot should load only when relevant. **Copilot memory** stores repo facts and preferences automatically.
> Copilot Dreaming (public preview, restrictions apply) can keep memories current and propose updates to instructions, skills, and agent files in a pull request.
> In Copilot CLI, start a new session after changing instructions, and run `/skills reload` after creating a skill.

| Time | Segment | Outcome |
| --- | --- | --- |
| 0-3 | [Copilot Memory](#0-3-min---copilot-memory) | If enabled, it stores repo facts and preferences |
| 3-8 | [Repository instructions](#3-8-min---repository-instructions) | `.github/copilot-instructions.md` |
| 8-13 | [Path instructions](#8-13-min---path-instructions) | `.github/instructions/ui.instructions.md` |
| 13-23 | [Agent skill](#13-23-min---agent-skill) | `.github/skills/support-desk-review/` with `SKILL.md` and a UI safety script |
| 23-35 | [Ticket assignee](#23-35-min---ticket-assignee) | A feature built with that guidance and reviewed with the skill |
| 35-45 | [Optional: Review a Copilot Dreaming run](#35-45-min---optional---review-a-copilot-dreaming-run) | Check Copilot Dreaming output |

## 0-3 min - Copilot Memory

Copilot Memory allows Copilot to build knowledge over time and reuse it across sessions and supported clients. It stores two types of memories:

- Repository-level facts: Knowledge about the codebase shared with collaborators.
- User-level preferences: Personal working preferences that carry across repositories.

Copilot creates and validates memories as it works. You can also explicitly ask Copilot to remember something.

> [!NOTE] 
> If Copilot Memory is unavailable due to your settings, permissions, or organization policies, then move onto the repository instructions section.

**💬 Coaching prompts**

Try out one of these prompts! Use terms "Create a memory", "Remember", or "Store a memory" to explicitly request memory creation.

Repository memory examples:
```text
Create a memory for this repository: Keep src/main.js focused on app state and coordination. Put ticket rules in src/logic/tickets.js and DOM rendering in src/ui/render.js. Keep business logic independent of browser APIs.
```

```text
Store a memory to reuse the shared status, priority, and label constants from src/config.js. Route ticket persistence through src/logic/storage.js.
```

User preference examples:
```text
Remember that across all my projects, I prefer code change summaries that include potential risks and testing results.
```

```text
Across all my projects, remember that I prefer an explanation of the implementation approach and technical trade-offs before changes are made.
```

View repository memories at `https://github.com/ORG/REPO/settings/copilot/memory`.
View personal memories at `https://github.com/settings/copilot/memory`.

**✅ Check:** If a memory was created, review its content and scope. Verify that it accurately reflects the repository or your personal preferences.

**Discuss:** 
- Which information would you allow Copilot to learn over time, and which engineering requirements would you explicitly document in custom instructions?

> [!TIP]
> Copilot determines when a memory is relevant. 
> Use custom instructions for important engineering requirements that Copilot should consistently consider.

## 3-8 min - Repository instructions

Repository instructions give shared context without repeating it in every prompt. It makes it easier for Copilot to quickly find resources without searching every file. Keep them short. Keep them relevant and remove any outdated information. Remove any proposed rule that is not broadly useful or not supported by the repo. Make sure you create a fresh agent session after creating or modifying instructions and before validating their behavior.

**Exercise Goal**

Create concise repo-wide instructions for Copilot.

**Starter template**

```markdown
# Project overview 

A brief description of the project and its purpose, goals, and scope.

## Libraries and Frameworks

- 
- 

## Coding standards

- 
- 

## Relevant configurations or guidelines

- 
- 

```

**💬 Coaching prompt**

```text
Inspect README.md, package.json, src/main.js, src/config.js, and the src/ layout. Explain what belongs in repository-wide instructions versus path instructions or a skill. Propose concise rules with evidence from the files. Create .github/copilot-instructions.md under 30 lines, covering how to run and test the app, the layout, and only conventions that apply broadly.
```

>[!TIP]
> Use this onboarding prompt to set up repo instructions found in [GitHub Documentation](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions#creating-repository-wide-custom-instructions).
> Try it out on your personal repositories!

**✅ Check:** The file mentions `python3 -m http.server 8000`, `node --test`, and no dependencies, with no npm install step. In a new CLI session, `/instructions` lists it.

## 8-13 min - Path instructions

Path instructions keep focused rules for certain files or paths. The `applyTo` glob syntax which files match, and you restrict them from other agents if needed.

**Exercise Goal**

The goal is to create `.github/instructions/ui.instructions.md` to apply to the UI files `src/ui/**/*.js`.

**Starter template**

```markdown
---
applyTo: ""
---
## Relevant configurations or guidelines

- 
- 

```

**💬 Coaching prompt**

```text
Now create the path-specific instructions with the suggestion you mentioned above for the UI files.
```

**✅ Check:** The instructions in your `.github/` directory are correct. Commit: `git add .github && git commit -m "Add repo instructions"`.

**If something goes wrong:** The filename must end in `.instructions.md`, and an `applyTo` glob syntax that starts with `*` must be quoted.

## 13-23 min - Agent skill

An agent skill is a folder of instructions and, optionally, scripts, examples, or other resources that Copilot can load when relevant to a specialized task. Project skills live in `.github/skills/SKILL-NAME/SKILL.md` and work with Copilot cloud agent, Copilot code review, Copilot CLI, the Copilot app, and agent mode in VS Code.

**Exercise goal**

The goal is to create `.github/skills/support-desk-review/`, a skill Copilot loads when you ask it to review a change before you commit. It bundles a small Node script, `check-ui-safety.mjs`, that flags unsafe HTML APIs such as `innerHTML`, so the same check runs the same way every time. Reviews do not happen on every task, so this belongs in a skill rather than repository instructions. Copilot code review can also use relevant skills in `.github/skills`, so the same checklist can apply to your pull requests.

**Starter template**

```markdown
---
name: 
description: 
---

Instructions
Examples
Guidelines Copilot can follow

```

**💬 Steps to create the skill**

1. Run the coaching prompt below. Copilot explains the frontmatter, then proposes `SKILL.md` and the script, and waits for your approval.
2. Read the script before you approve it. A skill's scripts run on your machine, so you should understand what they do.
3. Approve it, then run `/skills reload` and `/skills list` in Copilot CLI.
4. To try it: `Use the /support-desk-review skill to review my current changes.`

**💬 Coaching prompt**

```text
Inspect src/ui/render.js, src/main.js, index.html, and my .github/instructions/ui.instructions.md. Explain the required SKILL.md frontmatter and how Copilot uses the description to decide when to load a skill. Then propose a project skill named support-desk-review for reviewing a change before commit. Include check-ui-safety.mjs in the skill folder: a Node script with no npm packages that scans src/**/*.js, skipping test files, for innerHTML, outerHTML, insertAdjacentHTML, and document.write, prints each finding as file:line, and exits with code 1 if it finds any. The SKILL.md body should tell Copilot to run node --test and the script, check that every new form control has a label and business rules stay in src/logic/, and report findings without changing files. Do not add allowed-tools.
```

**✅ Check:** `support-desk-review` appears in `/skills list`. Add `el.innerHTML = ticket.title;` to `src/ui/render.js`. This is a security risk ONLY for testing, so please remove after your tests are done. Do not execute or commit the unsafe code.

Try to trigger the skill with the following prompt

**💬 Coaching prompt**

For automatic review, run:
```text
Should I commit this change?
```

To manually trigger the skill, run:
```text
/support-desk-review Review my current changes before I commit.
```

REMOVE IT, then run the skill again to confirm it passes.

Commit after review: `git add .github && git commit -m "Add support-desk-review skill"`.

**If something goes wrong:** The file must be named `SKILL.md`, the directory name and `name` must be lowercase with hyphens, and both `name` and `description` are required. The script fails on `recursive`: update Node.js to version 20 or later.

## 23-35 min - Ticket assignee

The prompt is brief on purpose. Review the diff and identify how repository instructions, path-specific instructions, memories (if available), and your prompt influenced the implementation. Then let the skill review it.

**💬 Copy-ready Copilot prompt**

```text
Add an assignee to tickets. Assignees are Alex, Sam, and Priya, plus Unassigned. Show the assignee in the list and detail panel, let me change it in the detail panel, and add an Assignee filter. Treat tickets saved before this change as Unassigned. Explain which repository guidance you used, then run node --test.
```

**✅ Check:** Change an assignee and refresh: it is still there. Filter by **Unassigned**. Tickets saved before this change show as Unassigned. `node --test` passes.

**If something goes wrong:** Old tickets show "undefined": ask Copilot to treat a missing assignee as Unassigned when loading, with a test. The page breaks: select **Reset demo data** and check the browser console.

Before you commit, review the change with your skill:

```text
/support-desk-review review my changes for the assignee feature.
```

**✅ Check:** The review reports the script result, the test result, and whether the new Assignee controls have labels. Fix any finding before you commit.

Then commit your work:

```bash
node --test
git add -A
git commit -m "Exercise 03: teach the repo"
git push
```

**Extra challenge:** Open a pull request for your changes and request a review from Copilot. Compare its comments with your skill's checklist.

## 35-45 min - OPTIONAL - Review a Copilot Dreaming run

Copilot Dreaming helps keep repository guidance up to date as a project evolves. It runs in the background, analyzing eligible Copilot sessions, repository content, and existing guidance to identify opportunities for improvement.

For example, if the Support Desk application introduces a new testing convention or changes how UI components are structured, Dreaming may identify existing instructions or skills that need to be updated.

Dreaming proposes changes to checked-in guidance through pull requests, allowing developers to review the changes before incorporating them into the repository.

**Exercise Goal**

Explore how Copilot Dreaming can help maintain the types of repository guidance you created throughout this exercise.

> [!NOTE]
> Copilot Dreaming is in public preview and requires an eligible Copilot plan and applicable settings. Each run consumes AI credits, even if no changes are proposed. For availability and prerequisites, see [About GitHub Copilot Dreaming](https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-dreaming).

**Steps to review a Dreaming run**

1. In the GitHub Copilot app, navigate to **Automations > Dreaming**.
2. Under **Repository Dream runs**, select a completed run that includes a proposed change to repository guidance.
3. Open the associated pull request and review the proposed changes.
4. Compare the changes against the current codebase and existing engineering conventions.

**Discuss:**

- What information led Copilot to propose this change?
- Does the proposed guidance belong in repository instructions, path-specific instructions, or an agent skill?
- How could this change influence future agent behavior?
- Would you approve the proposed changes? Why or why not?

**✅ Check:** You can explain why a proposed change is relevant to the repository and how it could influence future agent behavior.

> [!IMPORTANT]
> If a completed Dreaming run with proposed changes is unavailable, review a trainer-provided example or skip this section. Do not enable Dreaming or merge a proposed pull request as part of this exercise.
---

**Previous:** [02 Create your agent](02-create-your-agent.md) · **Next:** [04 Extend](04-extend.md)
