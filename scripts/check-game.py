from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "stage16" / "Source"


def main():
    """Run the core content, graph and campaign checks."""
    subprocess.run([sys.executable, "make-branch-demo.py"], cwd=SOURCE, check=True)
    suites = (
        "content-tests.cjs",
        "graph-tests.cjs",
        "stage17-tests.cjs",
        "stage18-tests.cjs",
        "stage19-tests.cjs",
    )
    for suite in suites:
        print(f"Checking {suite}", flush=True)
        subprocess.run(["node", suite], cwd=SOURCE, check=True)


if __name__ == "__main__":
    main()
