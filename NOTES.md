# NOTES
1. Broke: `normalize_city` alias lookup was case-sensitive; `min_years` took the last number ("0-2 yrs" -> 2); `dedupe` key was case-sensitive and used the raw city.
2. Fixed in `jobfeed/feed.py` only: lowercase alias lookup; smallest number wins; key = case-folded company + title + normalized city. Tests untouched, `pytest -q`: 3 passed (325 posts -> 231 unique -> 164 fresher).
3. Track: Frontend only (no `search()` / `GET /jobs`). `frontend/` = Vite + React + Tailwind; search + city filter work together; loading, error and empty states; 1/2/3 columns.
4. `scripts/build_feed.py` writes `fresher_feed` output (newest first) to `frontend/public/feed.json`, so cleaning rules stay in Python.
5. Checked: `npm run build` OK; filters, empty state, 375/768/1280px, console errors in a browser. Not tested: error state, no frontend unit tests.
6. Threw away: nothing. Not done: deployment link (not yet deployed), backend track. Data oddities shown as-is (e.g. "Senior Software Engineer", 0-1 years).
7. Run: `pip install pytest && pytest -q`, then `cd frontend && npm install && npm run build && npm run preview`.
