"""Write the cleaned fresher feed (newest first) to frontend/public/feed.json."""
import json, sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from jobfeed.feed import load, fresher_feed

root = os.path.join(os.path.dirname(__file__), "..")
jobs = sorted(fresher_feed(load(os.path.join(root, "data", "jobs.json"))), key=lambda j: j["posted_on"], reverse=True)
with open(os.path.join(root, "frontend", "public", "feed.json"), "w") as f:
    json.dump(jobs, f, indent=1)
print(f"wrote {len(jobs)} jobs")
