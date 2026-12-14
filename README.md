# Support Desk: GitHub Copilot Agents

## Your mission

Your engineering team owns an internal support-ticket tracker. As ticket volume grows, support representatives need better ways to find, prioritize, assign and create tickets. Deliver these improvements with GitHub Copilot agents while maintaining existing behavior and demonstrating that the changes work.

The workshop consists of five exercises. You will practice delegation, reusable agent customization, context engineering, external tools and human review. The baseline deliberately lacks several features; it is not a production support system.

## Who this is for

Developers who already use Copilot chat and completions and want to build and steer agents. Basic Copilot use gets only a quick recap.

**In scope:** context engineering, repository and path instructions, custom agents, agent skills, MCP, plugins and extensions, GitHub Intelligence, one bounded cloud agent task, and human review of agent output.

**Out of scope:** Copilot Automations and coordinating several agents on one task. Exercises use a few surfaces together, but you direct each agent yourself.

## What you will be able to do

Each outcome has a check you can show during the workshop.

| You can... | Practiced in | Evidence |
|---|---|---|
| Choose between local and cloud agents and delegate a bounded task | [01](exercises/01-agent-client.md) | An issue with acceptance criteria assigned to Copilot, plus at least one reviewed local change |
| Create a custom agent and refine it from observed behavior | [02](exercises/02-create-your-agent.md) | `support-desk-dev.agent.md`, one rule it followed and one you changed |
| Give agents reusable repository context | [03](exercises/03-teach-the-repo.md) | A Copilot Memory you created and verified, if enabled,Instructions, a `support-desk-review` skill with a bundled script that you reuse before each commit, and a diff you trace back to that guidance |
| Extend an agent with tools and choose the right customization | [04](exercises/04-extend.md) | A GitHub MCP tool call you approved, tests written before code, and your choice of MCP, plugin, skill or extension for a given need |
| Review agent output before accepting it | [02](exercises/02-create-your-agent.md), [05](exercises/05-ship-the-app.md) | A recorded review covering correctness, evidence, judgment and scope, and a definition-of-done walkthrough |

These checks show what you did in the workshop. They do not measure productivity or business impact on your team's code; that needs separate evidence after the workshop.

## Getting started

- Obtain Copilot access and verify cloud agent, MCP and plugin policies with your facilitator. Use an approved training account and repository.
- Install Git, Node.js v20+ with its built-in test runner, Python 3 (or another local HTTP server), GitHub CLI, Copilot CLI, an IDE with Copilot Chat, and the Copilot app if available. Authenticate the clients and GitHub CLI (`gh auth login`).
- [Fork the repository](https://github.com/ps-copilot-sandbox/copilot-agent-support-desk/fork), enable Issues in your fork if necessary, and replace USERNAME below.

```bash
git clone https://github.com/USERNAME/copilot-agent-support-desk.git support-desk
cd support-desk
node --test
python3 -m http.server 8000
```

On Windows, use `py -m http.server 8000`. Open http://localhost:8000. Do not open index.html directly. Confirm the baseline tests pass, the app displays tickets and `git remote -v` points to your fork. Keep the server running in a separate terminal. The application itself requires no packages; Copilot activities require service access.

## Project structure

| Location | Responsibility |
|---|---|
| `index.html`, `styles.css` | Page structure and styling |
| `src/main.js` | State and event handling |
| `src/config.js` | Shared configuration |
| `src/data/seed.js` | Synthetic tickets |
| `src/ui/render.js` | DOM rendering |
| `src/logic/` | Business rules, storage and tests |

The app uses browser localStorage. Reset demo data restores the seed tickets. Use only synthetic information.

## Workshop exercises

| Exercise | Support Desk feature | Copilot capabilities |
|---|---|---|
| [01 Agent client](exercises/01-agent-client.md) | Find and prioritize tickets | Cloud agent, Copilot app, IDE agent mode |
| [02 Create your agent](exercises/02-create-your-agent.md) | Create a custom agent and sort tickets | Custom agents, agent selection, review |
| [03 Teach the repo](exercises/03-teach-the-repo.md) | Establish ownership consistently | Copilot Memory, repository and path instructions, agent skills, optional Copilot Dreaming review |
| [04 Extend](exercises/04-extend.md) | Identify missed response targets | MCP, plugins, test-first development, integrated browser, extensions |
| [05 Ship the app](exercises/05-ship-the-app.md) | Create tickets and validate release readiness | Agent selection, delegation, review |

## Engineering expectations

Keep the dependency-free architecture. Use pure functions for business rules, automated tests for new behavior, accessible form labels and safe DOM text rendering. Review changes and tool approvals yourself. Different implementations are welcome if they satisfy the acceptance criteria.

## If you fall behind

Commit any unfinished work first so it stays recoverable. Pair with a learner who finished or ask the facilitator for help. Exercises 02 and 03 can be completed independently; exercise 05 integrates all features. If earlier features are missing, prioritize the current exercise and record what is missing. Reset demo data only if you are willing to discard browser-saved tickets.

Facilitators: [delivery guide](WORKSHOP-INSTRUCTOR.md).
