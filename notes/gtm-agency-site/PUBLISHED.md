# GTM agency one-pager (working name: Floorline)

- Live URL: https://waxen-basin-84qe.here.now/
- Slug: waxen-basin-84qe
- Published: 18 Nov 2026, about 2:33 PM Asia/Karachi
- Action: create (new site, no --slug)
- Source: /workspace/gtm-agency-site/build/ (template.html, styles.css, main.js, svg.py, build.py). Output: /workspace/gtm-agency-site/site/
- Copy: copy.md. Design notes: DESIGN.md. Screens: screens/

## Placeholders to edit (search the HTML comments)
- Name "Floorline" (working name; options Proofsend, Three Path Outbound)
- Booking link: every href="#book"
- Prices, pilot credit, 30 day notice (marked EDITABLE DEFAULT)
- Week 3 launch promise (marked NAJEE TO CONFIRM)
- Contact email, legal entity and address in the footer

## Update the same site (overwrite this slug only)
```
cd /workspace/gtm-agency-site && python3 build/build.py \
 && grep -rnP "[\x{2014}\x{2013}]" site || echo "no dashes"
export PATH="$HOME/bin:$PATH"
rm -rf /tmp/gtm-agency-publish && cp -r site /tmp/gtm-agency-publish
/home/box/agent-data/plugins/cache/cursor-public/here_now/8ec223e927bb2247636aa0653536f63385f05298/skills/here-now/scripts/publish.sh /tmp/gtm-agency-publish --slug waxen-basin-84qe --client cursor
```
build.py stamps a new ?v= on every asset URL each run, so browsers fetch fresh CSS, JS and fonts.
