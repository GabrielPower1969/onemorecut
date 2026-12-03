#!/usr/bin/env bash
# One-shot setup: installs what is missing (Node.js 18+, ffmpeg), then npm install and a test render.
# Safe to run again. macOS (Homebrew), Linux (apt/dnf), Windows (Git Bash + winget).
# The only step a person may have to do: type their computer password when the installer asks.
set -uo pipefail
say() { printf '\n== %s\n' "$*"; }
have() { command -v "$1" >/dev/null 2>&1; }
node_ok() { have node && [ "$(node -p 'process.versions.node.split(".")[0]')" -ge 18 ]; }

os="$(uname -s)"
install() { # $1 = brew name, $2 = apt name, $3 = winget id
  case "$os" in
    Darwin)
      if ! have brew; then
        say "Installing Homebrew (it may ask for your Mac password)"
        NONINTERACTIVE=1 /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
        for b in /opt/homebrew/bin/brew /usr/local/bin/brew; do [ -x "$b" ] && eval "$("$b" shellenv)"; done
      fi
      brew install "$1" ;;
    Linux)
      if have apt-get; then sudo apt-get update -y && sudo apt-get install -y "$2"
      elif have dnf; then sudo dnf install -y "$2"
      else echo "Install $2 with your package manager, then run this again."; exit 1; fi ;;
    MINGW*|MSYS*|CYGWIN*)
      winget install -e --id "$3" --accept-source-agreements --accept-package-agreements
      echo "Close and reopen the terminal so the new PATH is picked up, then run this again." ;;
    *) echo "Unknown system $os: install $1 yourself."; exit 1 ;;
  esac
}

say "Checking Node.js"
if node_ok; then node -v; else
  case "$os" in Linux) install node nodejs OpenJS.NodeJS.LTS
    node_ok || { echo "Your distro's Node is too old. Get 18+ from https://nodejs.org"; exit 1; } ;;
  *) install node nodejs OpenJS.NodeJS.LTS ;; esac
fi

say "Checking ffmpeg"
have ffmpeg && ffmpeg -version | head -1 || install ffmpeg ffmpeg Gyan.FFmpeg

node_ok && have ffmpeg || { echo "Node or ffmpeg still missing (see the message above)."; exit 1; }

cd "$(dirname "$0")/.."
say "Installing project packages (first time downloads a headless browser, a few minutes)"
npm install || exit 1

say "Test render"
npm run sample && npm run preview && npm run covers || exit 1
say "Done. Open out/demo-preview.mp4 and out/cover-3x4.jpg — if you see a vertical film and a cover, you are ready."
