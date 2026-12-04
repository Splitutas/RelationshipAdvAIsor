# GaslAIght extension

Jokeathon project (Commit Athens @ Sui Hub). See [../docs/PLAN.md](../docs/PLAN.md).

## Build

```bash
cd extension
npm install
npm run build      # or: npm run watch
npm run typecheck
```

## Load in Chrome

1. Go to `chrome://extensions`, enable **Developer mode**
2. **Load unpacked** → select `extension/dist`
3. Open the extension's **Options** page (Details → Extension options) and set it up:
   - **Claude API key:** paste it, click **Test key** (a free model lookup, no tokens spent), then **Save**
   - **Your display name** as it appears in the Instagram export
   - **Instagram export zip** (JSON format), optional
4. Open a chat at `instagram.com/direct/t/...` and click the GaslAIght icon (or `Alt+G`) **with that tab in front**

After a rebuild, hit the reload ↻ on the extension card and refresh the Instagram tab.

The API key lives only in `chrome.storage.local` in your browser. Never commit it, and don't paste it into code or chat.

## Status

| Feature | File(s) | Status |
|---------|---------|--------|
| On-demand activation + panel | `background.ts`, `content/panel.ts` | ✅ Tested on the live chat |
| Selectors | `content/selectors.ts` | ✅ Verified against live Instagram (English UI, 2026-12-04) |
| Sync history: reverse-scroll + read + stitch | `content/scrape.ts` | ✅ Tested: 21/21 messages, senders correct |
| Export parsing + overlap merge | `lib/export.ts`, `lib/merge.ts` | ✅ Logic checks pass · ⏳ no real export tested yet |
| Forge: click-to-edit | `content/forge.ts` | ✅ Tested, nothing sent |
| Forge: insert fake bubble | `content/forge.ts` | ✅ Tested (lands at the bottom) |
| Capture cropped to the chat | `content/forge.ts`, `content/index.ts` | ✅ Tested |
| Coach (Claude, `claude-opus-5-5`, structured output) | `lib/coach.ts` | ✅ Builds · ⏳ needs a real API key to test |
| API key test button | `options.ts`, `static/options.html` | ✅ Builds · ⏳ needs a real API key to test |

## TODO

- [ ] **Coach:** paste the API key, click Test key, then run Coach me on the chat. Tune `SYSTEM_PROMPT` in `src/lib/coach.ts` if the jokes don't land.
- [ ] **Export:** load a real Instagram export (JSON) and check that Sync reports an overlap instead of "no overlap found".
- [ ] **Panel placement:** on smaller windows the panel covers your own (right-side) messages. Make it collapsible or draggable.
- [ ] **Reply bubbles:** check that Forge edits and inserted bubbles look right next to "You replied to…" quotes.
- [ ] **Inserted bubbles can vanish** if Instagram re-renders the chat (for example, a new message arrives). Capture right after inserting.
- [ ] **Non-English Instagram UI:** the header selector uses the English aria-label `Open the profile page of`. Add other languages if needed.
- [ ] Demo rehearsal + pitch.
