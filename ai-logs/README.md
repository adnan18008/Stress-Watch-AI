# AI Logs

Use this folder to keep the full prompt and response history for the project. Reviewers look for the way you iterated, not only the final answer.

## Prompt / Response Format

```md
## Prompt
What prompt you typed to the AI - as specific as possible.

## Response
The full response the AI gave you.

---

## Prompt
Your next prompt...

## Response
The next response...
```

## Capture a Terminal Session

```bash
#!/bin/bash
# ai-log-capture.sh
# Records your terminal session to a file.
# Usage: bash ai-log-capture.sh my-session.txt
# Press Ctrl+D or type 'exit' to stop recording.

OUTPUT="${1:-ai-session.txt}"
echo "Recording session to $OUTPUT - press Ctrl+D to stop."
script -q "$OUTPUT"
echo "Session saved to $OUTPUT"
```

## Tips for High-Quality Logs

- Include your full conversation - reviewers look for how you iterated, not just the final prompt.
- Do not edit or clean up AI responses. Commit raw exports whenever possible.
- If you used multiple tools, drop a separate file for each into `/ai-logs/` - no need to zip.
- Your repo is public, so your logs are public. Scrub any API keys or secrets before committing.
- Minimum: at least 1 file in `/ai-logs/`. No maximum on conversation length or file count.
