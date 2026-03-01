import pandas as pd
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
TLE_PATH = BASE_DIR / "tle.csv"

def load_tle_csv():
    return pd.read_csv(TLE_PATH)