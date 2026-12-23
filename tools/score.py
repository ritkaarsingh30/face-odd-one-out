"""Score the answers sheet, one line per personality.

Download the Answers tab as CSV (File > Download > CSV), then:
    python tools/score.py answers.csv

Reading the result: if people pick the lookalike far more often than
chance (25%), the other 3 images read as one consistent person.
Near 25% means the face doesn't hold, or the lookalike is too close.
"""
import csv
import statistics
import sys
from collections import defaultdict

CHANCE = 0.25


def main(path: str) -> None:
    by_face = defaultdict(list)
    with open(path, newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            by_face[row["personality"]].append(row)

    print(f"{'personality':<12}{'answers':>8}{'spotted':>9}{'unsure':>8}{'median s':>10}")
    for face, rows in sorted(by_face.items()):
        n = len(rows)
        spotted = sum(r["correct"].upper() == "TRUE" for r in rows) / n
        unsure = sum(r["unsure"].upper() == "TRUE" for r in rows) / n
        median_s = statistics.median(int(r["time_ms"]) for r in rows) / 1000
        print(f"{face:<12}{n:>8}{spotted:>9.0%}{unsure:>8.0%}{median_s:>10.1f}")
    print(f"\nChance level is {CHANCE:.0%}.")


if __name__ == "__main__":
    main(sys.argv[1])
