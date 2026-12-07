**What broke**
Three bugs in `jobfeed/feed.py`, one per failing test:
- `normalize_city`: the alias lookup was case-sensitive. "bangalore" and "Delhi" mapped, but "Bangalore" and "PUNE" didn't.
- `min_years`: it took the last number in the text, so "0-2 yrs" gave 2 and "1-3 years" gave 3. Fresher posts were dropped.
- `dedupe`: the duplicate key used the raw company, title and city, so "Data Analyst" and "DATA ANALYST" counted as different. "bangalore" and "Bengaluru" were also treated as different cities.

**What I changed**
- I changed only `jobfeed/feed.py`: lowercase alias lookup, the smallest number wins, and the dedupe key is case-folded and uses the cleaned city.
- I didn't edit the tests. `pytest -q` shows 3 passed.
- 325 posts become 231 unique posts, and 164 of those are fresher posts.
- I chose the frontend track: a React and Tailwind page with a search box and a city filter that work together, plus loading, error and empty states. It is mobile-first.
- `scripts/build_feed.py` generates `frontend/public/feed.json` from the Python code, so the cleaning logic lives in one place.

**What I threw away / did not do**
- I threw away nothing.
- I did not build the backend track (`search()` and `GET /jobs`).
- I have not deployed the page, and I did not test the error state or write frontend tests.
- Some data looks odd, for example "Senior Software Engineer" at 0-1 years. I show it as it is.

**Prompts**
I used Claude Code. My main prompt asked it to inspect the repo, fix the three failing tests with the smallest changes and no test edits, build the React job feed, and write NOTES.md.
