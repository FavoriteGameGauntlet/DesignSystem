# Page header illustrations

The desktop app uses decorative SVGs to the right of page titles.

- Use a transparent `216 × 70` canvas with `viewBox="0 0 216 70"`. Add `aria-hidden="true"` because the adjacent heading names the page.
- Start with a recognisable object or a short scene from the page. Use as much width as the subject needs. A line should show a sequence, relationship or movement, like the timeline in History.
- Use rounded caps and joins. Start with a 2-unit outline and use 1.5 units for fine detail. Keep a single focal point with `--accent`.
- Use `--text-strong` for the main outline, `--text-muted` for quieter outlines and `--text-subtle` for secondary lines. Use `--surface-card` or `--surface-page` for fills inside shapes, such as where a foreground object covers one behind it.
- Use one SVG for both themes. Keep the amber accent and use `--text-on-accent` for dark detail on amber. `--accent`, `--text-on-accent` and `--text-subtle` share the same values across themes. If you include fallback colours in the SVG, use the light-theme values.
- Review on `--surface-page` at 216 px and 128 px wide in both themes. Compare related pages side by side and check that the main shapes are still easy to tell apart at 128 px.

Reuse a shape when it represents the same thing on two pages. Resources and Exchanges use the same flask geometry. Exchanges gives it a stronger outline to match the token and arrows. The profile uses one avatar in the same style as the group on Participants.
