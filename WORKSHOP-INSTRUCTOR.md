# 🧭 Facilitator notes

Five exercises built around Support Desk, a small support-ticket tracker. Learners already use Copilot, so the surface tour is quick. Judge progress by each exercise's ✅ check and `node --test`, not by matching code. The [outcomes and evidence](README.md#what-you-will-be-able-to-do) table lists what each learner should be able to show. Copilot Automations and multi-agent coordination are out of scope; redirect those questions.

| Exercise | Learners use | Learners add |
| --- | --- | --- |
| [🚀 01 Agent client](exercises/01-agent-client.md) | Cloud agent, Copilot app, VS Code agent mode | Priority counts, print view, status-summary filters |
| [🤖 02 Create your agent](exercises/02-create-your-agent.md) | Custom agent creation and review | Ticket sorting |
| [📚 03 Teach the repo](exercises/03-teach-the-repo.md) | Copilot Memory, Repository instructions, path instructions, an agent skill, optional Copilot Dreaming review | Ticket assignee |
| [🔌 04 Extend](exercises/04-extend.md) | Built-in GitHub MCP server, `testing-automation` plugin, the app's integrated browser, choosing an extension | Overdue badge |
| [🏁 05 Ship the app](exercises/05-ship-the-app.md) | Everything together | New ticket form and fixes |

## Session timing

Four hours (240 minutes), including a 15-minute break. The optional Dreaming review is not included.

| Section | Teaching minutes | Exercise minutes | Section total |
| --- | --- | --- | --- |
| Introduction | 10 | 0 | 10 |
| Introduction to AI agents | 10 | 0 | 10 |
| Explore GitHub's agent capabilities | 15 | 20 | 35 |
| Create your first agent | 10 | 25 | 35 |
| Break | - | - | 15 |
| Give agents the right context | 10 | 35 | 45 |
| Extend agent capabilities | 10 | 30 | 40 |
| Delegate work to agents | 5 | 30 | 35 |
| Human oversight | 10 | 0 | 10 |
| Conclusion | 5 | 0 | 5 |
| **Total** | **85** | **140** | **240** |

## Before the workshop

- [ ] Every learner has Copilot, and cloud agent is enabled for them. On Copilot Business or Enterprise, an administrator enables it in policy settings.
- [ ] MCP servers and plugins are allowed by your organization's Copilot policies.
- [ ] Learners have the tools in [Getting started](README.md#getting-started). See [Installing Copilot CLI](https://docs.github.com/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli).
- [ ] Learners have run `python3 -m http.server 8000` and `node --test` once.
- [ ] You have run every exercise in a fresh copy of this repository.

## Network and access

The app and tests need no network. The workshop needs only `github.com` and Copilot, never the npm registry or a CDN.

| Used in | Needs | If it is blocked |
| --- | --- | --- |
| EX 01 cloud agent | Issues enabled | Go to repo settings -> General -> Enable Issues |
| Ex 01 cloud agent | Cloud agent enabled for the learner's repository | Same task in a separate local session during Exercise 01 if time allows |
| Ex 04 GitHub MCP server | Nothing extra. Built into Copilot CLI, read-only by default. | Paste the issue text into the prompt |
| Ex 04 plugin | Plugins allowed by policy, access to `github/awesome-copilot` on GitHub | Same test-first steps with plain prompts |
| Ex 04 integrated browser | The GitHub Copilot app | A normal browser tab |

## Avoiding cloud agent conflicts

Exercise 01 uses file ownership so learners can improve the site while the cloud agent works:

1. Learners assign the cloud agent issue **first**, by minute 5.
2. While it runs, learners use the Copilot app, IDE, or CLI to add print styles in `styles.css`. If time allows, they use VS Code to add status-summary filters in `src/main.js` and `src/ui/render.js`. Keep both local tasks in the same feature-branch checkout.
3. From minute 13, learners review and merge the local PR first. Then they review the cloud PR against the acceptance criteria, test evidence, and scope. If it overlaps with the local changes, resolve conflicts and review again before merging. If it is not ready, leave it open and record why.
4. Learners sync `main` in their original workshop clone before moving on. Exercise 02 focuses on custom agent creation and does not depend on the priority-count feature.

Later exercises run locally, so there are no parallel changes to shared files.

## Say, show, do

**01 Agent client**

- **Say:** The cloud agent works in the background and ends in a pull request. The app and IDE work next to you.
- **Show:** Print a selected ticket from the Copilot app, then click a status count in VS Code to filter the queue.
- **Do:** Everyone assigns the issue by minute 5. Call time at 13 to review and merge the PRs that are ready. Leave time for learners to compare local and cloud execution.
- **Watch for:** Keep each task within its assigned files and preserve completed work. If learners' cloud pull requests are not ready, demonstrate the review process using a previously completed cloud agent pull request. Have learners evaluate the implementation against the acceptance criteria and determine whether they would merge it.

**02 Create your agent**

- **Say:** A custom agent is a teammate with a job description. When it misbehaves, fix the profile, not every prompt.
- **Coach, don't supply:** Learners write their own description, tools, and rules. Answer questions with questions: "Which file shows that?", "Would Copilot pick this agent for a docs task?", "Why does it need that tool?" Each learner reviews at least one agent-generated implementation, validates its behavior, and confirms that changes stay within the intended scope.
- **Debrief:** Ask two or three learners to read one rule aloud and say whether the agent followed it, and what they changed afterward.
- **Review:** Have learners use the sorting diff and test results to decide what to keep and what to ask the custom agent to revise.

**03 Teach the repo**

- **Say:** Copilot Memory stores repository facts and preferences. Dreaming maintains memories and repository guidance in the background; it can update memories automatically and propose instruction or skill changes in a pull request.
- **Demo:** Show how to create a Copilot Memory entry for the repo or personal context.
- **Say:** Repository instructions cover guidance relevant to almost every task, path instructions cover matching files, and a skill holds detailed instructions Copilot loads only when relevant.
- **Demo skills:** Use [Adding agent skills for GitHub Copilot](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills). Show the project skill location, `.github/skills/SKILL-NAME/SKILL.md`, then the required `name` and `description` frontmatter and the Markdown body. Explain that Copilot chooses a skill from the prompt and description, and that project skills work across cloud agent, code review, CLI, the Copilot app, and VS Code agent mode. Then open the learner's `support-desk-review` folder: the bundled `check-ui-safety.mjs` script shows that a skill can carry resources, not just instructions. Mention that Copilot code review can also use relevant skills in `.github/skills`. Point out that scripts and resources are optional, and that `shell` or `bash` should not be pre-approved in `allowed-tools` unless the skill and scripts are reviewed and trusted.
- **Show:** The assignee prompt is short on purpose. Match each change to the instructions, path rule, or prompt that caused it, then run the review skill before committing. Learners reuse it in Exercises 04 and 05.
- **Say, after the assignee:** Dreaming is in public preview, uses AI credits, and depends on plan, settings, policy, and session syncing. Do not enable it for the workshop. See [About GitHub Copilot Dreaming](https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/prompting-and-context/copilot-dreaming).
- **Optional extension:** Allow 10 additional minutes only if a completed Dreaming run is already available for an approved training repository. Have learners verify one result against repository evidence and review any proposed pull request without merging it. Otherwise, skip the extension; do not enable Dreaming or wait for a run.
- **Watch for:** Copilot CLI picks up new instructions only in a new session.

**04 Extend**

- **Say:** MCP gives an agent new tools. The GitHub MCP server lets Copilot read the issue instead of you pasting it.
- **Show:** Read one tool approval aloud and decide together whether to allow it.
- **Say:** Plugins bundle agents, skills, or MCP servers behind one install. Canvases are side panels you share with the agent.
- **Debrief:** Take answers to the "Choose the customization" check. Expected: MCP, plugin, extension.

**05 Ship the app**

- **Do:** Give less direction and let learners choose surfaces.
- **Close:** Ask each person which capability they will use first at work.

## Helping learners who fall behind

- Point to [If you fall behind](README.md#if-you-fall-behind), or pair them with someone who finished and review that learner's diff together.
- Exercises 02 and 03 do not depend on each other's features. If saved data looks wrong, select **Reset demo data**.
