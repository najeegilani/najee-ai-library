# Publishing (prepared, not run)

Nothing in this repo has been published. Run this only after Najee approves the landing library.

The here.now skill lives at:
`/home/box/agent-data/plugins/cache/cursor-public/here_now/8ec223e927bb2247636aa0653536f63385f05298/skills/here-now/`

Publish the landing library as a new site. Do not pass `--slug`, so here.now creates a fresh slug. Do not reuse the `devoted-vessel` slug.

Copy the page to a clean folder first, so the screenshots folder is not uploaded:

```bash
rm -rf /tmp/ds-publish && mkdir -p /tmp/ds-publish \
  && cp -r /home/box/design-system/examples/landing-library/index.html /home/box/design-system/examples/landing-library/assets /tmp/ds-publish/ \
  && bash /home/box/agent-data/plugins/cache/cursor-public/here_now/8ec223e927bb2247636aa0653536f63385f05298/skills/here-now/scripts/publish.sh /tmp/ds-publish --client cursor
```

Notes:

- Without a saved here.now API key the site is anonymous and expires in 24 hours. With a key in `~/.herenow/credentials` it is permanent.
- The script prints the live URL. Record it and the new slug here after the first publish.
- To update that same site later, run the same command with `--slug <new-slug>`.

## Published

- 2026-10-27: https://subtle-pillar-j94m.here.now/ (slug subtle-pillar-j94m, permanent, on Najee's account). Update with --slug subtle-pillar-j94m.
