from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "stage16" / "Source"


def main():
    """Build the complete campaign into the web publish directory."""
    output = ROOT / "public" / "index.html"
    output.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [sys.executable, str(SOURCE / "build-stage19.py"), str(output)],
        cwd=SOURCE,
        check=True,
    )
    print(f"Game built: {output}")


if __name__ == "__main__":
    main()
