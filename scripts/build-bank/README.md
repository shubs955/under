# Question bank builder

Builds `data/questions.json`, `data/questions.csv` and `data/schedule.json`.

```
cd scripts/build-bank
pip install -r requirements.txt
python build.py
```

- `hand_*.py` hold the hand-written questions (`question|short|value|difficulty|unit[|m][|as_of]`).
- `overrides.py` drops, fixes and rewords questions after review.
- `data/countries.json` is the mledoze/countries dataset (areas, borders).

After rebuilding, load the bank into the database with `npm run bank:load`.
