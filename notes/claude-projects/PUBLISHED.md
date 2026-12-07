# Published: Claude Projects, beginner to pro

Live URL: https://still-garden-y9hh.here.now/

- Slug: still-garden-y9hh (new site, created 17 November 2026, 11:45 PM Asia/Karachi)
- Source: clean copy of `/workspace/claude-projects/site` at `/tmp/claude-projects-publish-20261117-234534`
- Client: `--client cursor`
- Auth: authenticated, permanent
- Checks: HTML, CSS, JS, and all seven self-hosted font URLs returned HTTP 200

This is a new slug. Existing sites were not updated (sturdy-lemon-8ta6, dreamy-garnet-3t77, misty-plover-w3av, gentle-fossil-a9gb, frosty-marvel-d6t7, regal-aurora-6ts3, divine-signal-px7q, patient-diner-6qh9, witty-larch-33sc).

## Update this site later

Copy the site to a clean temp directory, then pass the existing slug:

```bash
DEST=/tmp/claude-projects-publish-$(date +%Y%m%d-%H%M%S)
mkdir -p "$DEST"
cp -a /workspace/claude-projects/site/. "$DEST/"

PUBLISH=/home/box/agent-data/plugins/cache/cursor-public/here_now/8ec223e927bb2247636aa0653536f63385f05298/skills/here-now/scripts/publish.sh

bash "$PUBLISH" "$DEST" --client cursor --slug still-garden-y9hh \
  --title "Claude Projects, beginner to pro" \
  --description "A plain guide to the workspace feature in Claude, from your first project to a daily status page."
```

Credentials are read from `~/.herenow/credentials`. Only use `--slug still-garden-y9hh` when updating this site. Do not reuse that flag to overwrite any other slug.

## Updates

- 17 November 2026, 11:56 PM Asia/Karachi: in-place update (`action=update`) added the light/dark theme toggle. Same URL. Source copy: `/tmp/claude-projects-publish-20261117-235633`. HTML, CSS, and JS returned HTTP 200 after the update.

- 18 November 2026, 12:16 AM Asia/Karachi: in-place update (`action=update`) fixed the theme toggle against cached CSS and replaced the text button with a 32px sun/moon icon. Cache-busting query is `?v=20261118a` on CSS, JS, and font URLs. Source copy: `/tmp/claude-projects-publish-20261118-001641`.
