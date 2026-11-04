# Project Workflow Skill

## Purpose
Use this workflow whenever working on the personal project in this repository. Its purpose is to preserve continuity between sessions, follow the project's agreed identity and criteria, and keep a reliable work history.

## Repository
- Repository: `JoanaFerrer/Proyecto-Personal---Joana`
- Main branch: `main`

## Activation
Activate this workflow when the user says `/start-project`, asks to continue working on the project, or otherwise clearly resumes work on this repository.

Use `/end-project` when the user asks to close or finish a work session.

## Start-of-session procedure
Before making project changes:

1. Inspect the repository tree on the current default branch.
2. Read these files if they exist:
   - `personalidad.md`
   - `contexto.md`
   - `criterio.md`
   - `log.md`
3. Read any other project files needed for the specific task.
4. Treat the definition files as the project's working reference:
   - `personalidad.md`: identity, personality and intended voice.
   - `contexto.md`: project background, goals, current state and relevant decisions.
   - `criterio.md`: design principles, preferences, constraints and rules.
   - `log.md`: chronological record of work sessions.
5. Briefly tell the user what context was recovered and where the project currently stands. If any expected file is missing, say so; do not pretend it was read.
6. If instructions conflict, point out the conflict and ask the user before making a consequential choice.

## Working procedure
- Work directly with the repository files using the connected GitHub tools.
- Inspect a file's current contents and SHA before updating it.
- Preserve existing content and decisions unless the user explicitly asks to change them.
- Do not invent personal attributes, project decisions, preferences, research findings or completed work.
- Ask before changing the project's identity, principles or durable constraints.
- Make focused changes that serve the user's request.
- Explain which files will change when that is useful; never claim a change succeeded until GitHub confirms it.
- Do not overwrite or delete files without a clear user request.
- If a task is ambiguous, ask one focused clarification rather than making broad assumptions.

## End-of-session procedure
When the user says `/end-project`, or clearly asks to finish the session:

1. Summarize the work actually completed in the current session.
2. Identify decisions agreed with the user, files changed, unresolved questions and next steps.
3. Append a dated entry to `log.md` with:
   - Session date
   - Work completed
   - Files created or modified
   - Decisions agreed
   - Pending items
   - Recommended next step
4. If `log.md` does not exist, create it.
5. Update `personalidad.md`, `contexto.md` or `criterio.md` only when a durable change has been explicitly agreed. Do not copy the whole session log into these files.
6. Confirm the GitHub changes and provide links to the updated files.

## Session log format
Use this structure for each entry in `log.md`:

```markdown
## YYYY-MM-DD — Session title

### Work completed
- ...

### Files changed
- ...

### Decisions agreed
- ...

### Pending
- ...

### Next step
- ...
```

Keep entries chronological, newest first or newest last consistently with the existing log. Preserve all previous entries.

## Important limitations
- A skill file is an instruction document; it does not automatically execute itself or create slash commands in every ChatGPT environment.
- The user can activate the workflow by saying `/start-project` or asking to continue the project. The assistant must still read the current repository files at the start of each session when GitHub access is available.
- The assistant must write to `log.md` at session end only when GitHub write access is available. If it is not available, provide the proposed log entry for the user instead.
