# Agent Bootstrap

Copy this block into the prompt of any new subagent before giving it a task.

---

## PASTE INTO SUBAGENT PROMPT

```
Before starting any work, read all files in the `context/` folder of this project.
The base path is: /Users/omarmelendrez/code/labs/crowdpulse/context/

Read these files in order:
1. project.md       — what CrowdPulse is, the arenas, target audience, content policy
2. stack.md         — full tech stack, repo structure, environment variables, build order
3. architecture.md  — system design, API routes, real-time layer, ranking pipeline, infra layout
4. database.md      — full Prisma schema with explanations
5. conventions.md   — non-negotiable rules for content, language, UI, auth, security
6. current-state.md — current phase, what is built, what is next, known issues
7. decisions.md     — architectural decisions already made and why
8. open-questions.md — unresolved questions

Do not proceed with the task until you have read all of these files.

After completing your task:
- If you made architectural or technical decisions, append them to context/decisions.md.
- If the current phase or priorities changed, update context/current-state.md with today's date.
- If you resolved an open question, mark it in context/open-questions.md.
- Append a changelog entry to docs/changelog.md describing what changed and why.
- Bump the affected app's package.json version.
```

---

## Notes for the main agent

- Subagents do not automatically read `CLAUDE.md` — the bootstrap block is the equivalent.
- Update this file if the context folder structure changes.
- The bootstrap block is intentionally self-contained so it can be pasted without modification.
