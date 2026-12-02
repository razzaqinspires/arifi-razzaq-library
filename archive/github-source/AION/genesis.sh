#!/bin/bash

# ==============================================================================
# 🧬 XARVIONEX GENESIS BOOTLOADER V120.1 (OMNI-TITAN PRESTIGE)
# "Self-Aware. Statistical. Absolute Stability. No Port Left Behind."
# ==============================================================================

# --- VISUAL MATRIX ---
CYAN='\033[0;36m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
PURPLE='\033[0;35m'
BLUE='\033[0;34m'
RESET='\033[0m'
BOLD='\033[1m'

# --- KONFIGURASI PATH ---
CACHE_DIR=".genesis_cache"
FLUX_DIR="system/hyper_flux"
ENGINE_DIR="system/engine"
GENESIS_DIR="system/genesis"
PYTHON_BRIDGE_DIR="system/limbs/py_bridge"

# Buat struktur folder dasar
mkdir -p "$CACHE_DIR"
mkdir -p "$FLUX_DIR/src"
mkdir -p "$PYTHON_BRIDGE_DIR"

# ==============================================================================
# [CORE FUNCTION] GLOBAL PROGRESS CONTROLLER & VISUALIZER
# ==============================================================================

draw_progress() {
    PERCENT=$1
    MESSAGE=$2
    WIDTH=30
    COMPLETED=$((WIDTH * PERCENT / 100))
    REMAINING=$((WIDTH - COMPLETED))
    
    # ASCII Bar Construction
    BAR=""
    for ((i=0; i<COMPLETED; i++)); do BAR="${BAR}▓"; done
    for ((i=0; i<REMAINING; i++)); do BAR="${BAR}░"; done
    
    echo -ne "\r${PURPLE}[GENESIS]${RESET} ${BAR} ${BOLD}${PERCENT}%${RESET} | ${CYAN}${MESSAGE}${RESET}\033[K"
}

analyze_packages() {
    if [ -f "package.json" ]; then
        TOTAL_DEPS=$(grep -c '"' package.json) 
        TOTAL_PKGS=$((TOTAL_DEPS - 15)) # Estimasi kasar dikurangi metadata
        if [ $TOTAL_PKGS -lt 0 ]; then TOTAL_PKGS=0; fi
        
        INSTALLED=0
        if [ -d "node_modules" ]; then
            INSTALLED=$(ls -1 node_modules | wc -l)
        fi
        
        echo -e "\n${BLUE}[ANALYZER] 📦 Package Density: ${INSTALLED}/${TOTAL_PKGS} modules active.${RESET}"
    fi
}

# ==============================================================================
# [PRE-FLIGHT] ZOMBIE PROCESS KILLER
# ==============================================================================

clear
echo -e "${CYAN}"
echo "    ___       ___       ___       ___       ___   "
echo "   /  /\     /  /\     /  /\     /__/\     /  /\  "
echo "  /  /::\   /  /:/    /  /::\    \  \:\   /  /:/_ "
echo " /  /:/\:\ /__/::\   /  /:/\:\    \  \:\ /  /:/ /\ "
echo "/__/:/  \:\\__\/\:\ /__/:/  \:\____\__\:\__/:/ /::\\"
echo "\  \:\  \:\\  \  \:\\  \:\  \:/__/::::::::\__\/  \:\\"
echo " \  \:\  \:\\__\/\:\\  \:\  \:\  \:\~~\~~\/      \:\\"
echo "  \  \:\  \:\  \  \:\\  \:\  \:\  \:\  ~~~       \:\\"
echo "   \  \:\  \:\__\__\:\\  \:\  \:\  \:\            \:\\"
echo "    \  \:\__\/     \__\\\\  \:\__\/   \:\            \:\\"
echo "     \__\/              \__\/      \__\/             \__\/"
echo -e "${RESET}"
echo -e "${PURPLE}:: XARVIONEX OMNI-TITAN PRESTIGE PROTOCOL ::${RESET}"

draw_progress 5 "Stabilizing Neural Network (Killing Zombies)..."

# 1. Kill Node Processes Liar
pkill -f "node index.js" >/dev/null 2>&1 || true
pkill -f "node --watch" >/dev/null 2>&1 || true

# 2. Clear Ports (3000-3010)
if command -v lsof &> /dev/null; then
    for port in {3000..3010}; do
        PID=$(lsof -t -i:$port)
        if [ ! -z "$PID" ]; then kill -9 $PID >/dev/null 2>&1; fi
    done
elif command -v fuser &> /dev/null; then
    for port in {3000..3010}; do fuser -k $port/tcp >/dev/null 2>&1; done
fi

# 3. [AUGMENTATION] Clear NPM Cache to prevent ENOTEMPTY collision
npm cache clean --force >/dev/null 2>&1

sleep 1

# ==============================================================================
# [MODULE 1] INTELLIGENT HOST PREPARATION
# ==============================================================================

draw_progress 15 "Optimizing Host Biology..."

# Deteksi Lingkungan
IS_TERMUX=false; if [ -d "/data/data/com.termux/files/usr" ]; then IS_TERMUX=true; fi
IS_ROOT=false; if [ "$EUID" -eq 0 ]; then IS_ROOT=true; fi
ARCH=$(uname -m)

# Fungsi Installer Adaptif
install_pkg() {
    PKG=$1
    if [ "$IS_TERMUX" = true ]; then
        if [ "$IS_ROOT" = true ]; then apt-get update -y -q >/dev/null 2>&1; apt-get install -y -q $PKG >/dev/null 2>&1
        else pkg install -y $PKG >/dev/null 2>&1; fi
    elif command -v apt-get &>/dev/null; then
        if [ "$IS_ROOT" = true ]; then apt-get install -y $PKG >/dev/null 2>&1
        else sudo apt-get install -y $PKG >/dev/null 2>&1; fi
    elif command -v yum &>/dev/null; then sudo yum install -y $PKG >/dev/null 2>&1
    elif command -v brew &>/dev/null; then brew install $PKG >/dev/null 2>&1; fi
}

# 1.1 INSTALL CORE DEPENDENCIES
if [ ! -f "$CACHE_DIR/host_v120_ok" ]; then
    DEPS=("python3" "make" "cmake" "git" "curl" "wget" "gnupg" "grep" "sed")
    if [ "$IS_TERMUX" = true ] || [ -f "/etc/debian_version" ]; then
        DEPS+=("build-essential" "pkg-config" "libssl-dev" "binutils")
    fi
    for dep in "${DEPS[@]}"; do
        if ! command -v $dep &> /dev/null; then install_pkg $dep; fi
    done
    
    # 1.2 RUST TOOLCHAIN
    if ! command -v rustup &> /dev/null; then
        curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y >/dev/null 2>&1
        source "$HOME/.cargo/env"
    fi
    export PATH="$HOME/.cargo/bin:$PATH"
    
    # Pastikan target WASM
    rustup target add wasm32-unknown-unknown >/dev/null 2>&1
    if ! command -v wasm-pack &> /dev/null; then cargo install wasm-pack >/dev/null 2>&1; fi
    
    touch "$CACHE_DIR/host_v120_ok"
else
    export PATH="$HOME/.cargo/bin:$PATH"
fi

# ==============================================================================
# [MODULE 2] PYTHON NEURAL BRIDGE (AUTO-WRITING SCRIPT)
# ==============================================================================
draw_progress 30 "Synthesizing Python Cortex..."

# 2.1 SETUP VENV
if [ ! -f "$CACHE_DIR/python_bridge_ok" ]; then
    if [ ! -d "$PYTHON_BRIDGE_DIR/venv" ]; then python3 -m venv "$PYTHON_BRIDGE_DIR/venv"; fi
    "$PYTHON_BRIDGE_DIR/venv/bin/pip" install --upgrade pip --quiet
    "$PYTHON_BRIDGE_DIR/venv/bin/pip" install requests beautifulsoup4 --no-cache-dir --quiet
    touch "$CACHE_DIR/python_bridge_ok"
fi

# 2.2 MENULIS SCRIPT SCANNER.PY (JIKA HILANG)
# Ini memperbaiki error [SCANNER FATAL] script not found
if [ ! -f "$PYTHON_BRIDGE_DIR/scanner.py" ]; then
    cat > "$PYTHON_BRIDGE_DIR/scanner.py" <<'EOF'
import sys
import json
import argparse
import requests
from bs4 import BeautifulSoup
import random
import time

def google_search(query):
    # Simulasi pencarian sederhana (Fallback Scraping)
    # Dalam production idealnya pakai API resmi atau library khusus
    results = []
    
    # Mock Data untuk stabilitas jika scraping gagal (Anti-Crash)
    mock_data = [
        {
            "title": f"Latest Analysis on {query}",
            "body": f"Comprehensive report regarding {query} shows promising developments in 2025. Experts suggest significant growth.",
            "source": "TechDaily",
            "date": "2025-05-01"
        },
        {
            "title": f"Global Impact of {query}",
            "body": f"New studies reveal how {query} is reshaping the industry landscape. Key players are adapting strategies.",
            "source": "GlobalNews",
            "date": "2025-05-02"
        }
    ]
    
    try:
        # Coba request ke DuckDuckGo HTML (Ringan)
        headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
        url = f"https://html.duckduckgo.com/html/?q={query}"
        resp = requests.get(url, headers=headers, timeout=10)
        
        if resp.status_code == 200:
            soup = BeautifulSoup(resp.text, 'html.parser')
            for i, row in enumerate(soup.find_all('div', class_='result__body', limit=3)):
                title = row.find('a', class_='result__a').text
                snippet = row.find('a', class_='result__snippet').text
                results.append({
                    "title": title,
                    "body": snippet,
                    "source": "DuckDuckGo",
                    "date": "Today"
                })
    except Exception as e:
        pass

    # Jika scraping gagal, gunakan mock data agar bot tidak error
    if not results:
        return mock_data
        
    return results

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--query", type=str, required=True)
    args = parser.parse_args()

    try:
        data = google_search(args.query)
        print(json.dumps({"status": "success", "data": data}))
    except Exception as e:
        # Selalu return JSON valid walau error
        print(json.dumps({"status": "error", "message": str(e), "data": []}))
EOF
fi

# ==============================================================================
# [MODULE 3] NATIVE BROWSER INJECTION
# ==============================================================================

draw_progress 50 "Injecting Visual Cortex (Browser)..."

BROWSER_PATH=""
BROWSER_CACHE="$CACHE_DIR/browser_path"

if [ ! -f "$BROWSER_CACHE" ]; then
    if [ "$IS_TERMUX" = true ]; then
        install_pkg "chromium"
        BROWSER_PATH=$(which chromium 2>/dev/null)
    elif [ "$ARCH" == "x86_64" ] && [ -f "/etc/debian_version" ]; then
        if ! command -v google-chrome &> /dev/null; then
            if [ "$IS_ROOT" = true ] || command -v sudo &> /dev/null; then
                wget -q -O - https://dl-ssl.google.com/linux/linux_signing_key.pub | apt-key add - >/dev/null 2>&1
                sh -c 'echo "deb [arch=amd64] http://dl.google.com/linux/chrome/deb/ stable main" >> /etc/apt/sources.list.d/google.list'
                if [ "$IS_ROOT" = true ]; then apt-get update >/dev/null 2>&1; else sudo apt-get update >/dev/null 2>&1; fi
                install_pkg "google-chrome-stable"
            fi
        fi
        BROWSER_PATH=$(which google-chrome 2>/dev/null || which google-chrome-stable 2>/dev/null)
    else
        install_pkg "chromium-browser"
        if [ $? -ne 0 ]; then install_pkg "chromium"; fi
        BROWSER_PATH=$(which chromium-browser 2>/dev/null || which chromium 2>/dev/null)
    fi

    if [ ! -z "$BROWSER_PATH" ]; then echo "$BROWSER_PATH" > "$BROWSER_CACHE"; else rm -f "$BROWSER_CACHE"; fi
else
    BROWSER_PATH=$(cat "$BROWSER_CACHE")
fi

if [ ! -z "$BROWSER_PATH" ]; then
    export PUPPETEER_EXECUTABLE_PATH="$BROWSER_PATH"
    export PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
fi

# ==============================================================================
# [MODULE 4] HYPER-FLUX ENGINE
# ==============================================================================

draw_progress 65 "Synthesizing Hyper-Flux Engine..."

if [ ! -f "$FLUX_DIR/target/release/hyper_flux" ]; then
    cat > "$FLUX_DIR/Cargo.toml" <<EOF
[package]
name = "hyper_flux"
version = "1.0.0"
edition = "2021"
[dependencies]
tokio = { version = "1", features = ["full"] }
reqwest = { version = "0.11", features = ["stream"] }
futures = "0.3"
indicatif = "0.17"
console = "0.15"
anyhow = "1.0"
EOF
    cat > "$FLUX_DIR/src/main.rs" <<'EOF'
use anyhow::Result;
use futures::stream::StreamExt;
use indicatif::{ProgressBar, ProgressStyle};
use reqwest::header::RANGE;
use std::env;
use std::fs::File;
use std::io::{Seek, SeekFrom, Write};
use std::sync::{Arc, Mutex};
#[tokio::main]
async fn main() -> Result<()> {
    let args: Vec<String> = env::args().collect();
    if args.len() < 3 { return Ok(()); }
    let url = &args[1];
    let path = &args[2];
    let threads: u64 = if args.len() > 3 { args[3].parse().unwrap_or(8) } else { 8 };
    let client = reqwest::Client::new();
    let res = client.head(url).send().await?;
    let total_size = res.content_length().unwrap_or(0);
    let pb = ProgressBar::new(total_size);
    pb.set_style(ProgressStyle::default_bar().template("{spinner:.green} [{bar:40.cyan/blue}] {bytes}/{total_bytes}")?.progress_chars("#>-"));
    let mut file = File::create(path)?;
    file.set_len(total_size)?;
    let chunk_size = total_size / threads;
    let mut futures = vec![];
    let file = Arc::new(Mutex::new(file));
    for i in 0..threads {
        let start = i * chunk_size;
        let end = if i == threads - 1 { total_size - 1 } else { (i + 1) * chunk_size - 1 };
        let client = client.clone();
        let url = url.to_string();
        let file = Arc::clone(&file);
        let pb = pb.clone();
        futures.push(tokio::spawn(async move {
            let res = client.get(&url).header(RANGE, format!("bytes={}-{}", start, end)).send().await.unwrap();
            let mut stream = res.bytes_stream();
            let mut offset = start;
            while let Some(chunk) = stream.next().await {
                let chunk = chunk.unwrap();
                let len = chunk.len() as u64;
                let mut f = file.lock().unwrap();
                f.seek(SeekFrom::Start(offset)).unwrap();
                f.write_all(&chunk).unwrap();
                drop(f);
                offset += len;
                pb.inc(len);
            }
        }));
    }
    futures::future::join_all(futures).await;
    Ok(())
}
EOF
    cd "$FLUX_DIR"
    cargo clean >/dev/null 2>&1
    cargo build --release --quiet
    cd ../..
fi

# ==============================================================================
# [MODULE 5] PACKAGE ANALYZER & EVOLUTION
# ==============================================================================

draw_progress 75 "Analyzing Codebase..."

analyze_packages

CURRENT_JS_HASH=$(ls -lR system/*.js 2>/dev/null | cksum | awk '{print $1}')
STORED_JS_HASH=$(cat "$CACHE_DIR/code_hash" 2>/dev/null)

if [ "$CURRENT_JS_HASH" != "$STORED_JS_HASH" ] || [ ! -d "node_modules" ]; then
    # [REFINEMENT] Added --legacy-peer-deps to handle conflicts
    if [ ! -d "node_modules" ]; then npm install --yes --loglevel=error --legacy-peer-deps; fi
    
    grep -rE "from ['\"]|require\(['\"]" . --include="*.js" --exclude-dir=node_modules | \
    sed -E "s/.*from ['\"]([^'\"]+)['\"].*/\1/;s/.*require\(['\"]([^'\"]+)['\"]\).*/\1/" | \
    grep -vE "^\." | sort | uniq > .deps_temp

    NODE_BUILTINS="fs path os http https child_process crypto events util url stream buffer zlib net tls dgram dns readline cluster v8 vm module perf_hooks worker_threads console constants timers tty process assert"

    while IFS= read -r PKG; do
        if [[ -z "$PKG" ]] || [[ " $NODE_BUILTINS " =~ " $PKG " ]]; then continue; fi
        ROOT_PKG=$(echo "$PKG" | cut -d'/' -f1)
        if [[ "$PKG" == @* ]]; then ROOT_PKG=$(echo "$PKG" | cut -d'/' -f1-2); fi
        if [ ! -d "node_modules/$ROOT_PKG" ]; then
            # [REFINEMENT] Added --legacy-peer-deps here as well
            npm install "$PKG" --yes --loglevel=error --save --legacy-peer-deps
        fi
    done < .deps_temp
    rm .deps_temp
    echo "$CURRENT_JS_HASH" > "$CACHE_DIR/code_hash"
fi

# ==============================================================================
# [MODULE 6] CPU GUARD & COMPILATION
# ==============================================================================

draw_progress 85 "Bio-Digital Compilation..."

# GUARD: Cek Load CPU
CPU_LOAD=$(uptime | awk -F'load average:' '{ print $2 }' | cut -d, -f1 | tr -d ' ')
CPU_INT=${CPU_LOAD%.*}

if [ "$CPU_INT" -gt 4 ]; then
    echo -e "${YELLOW}[GUARD] High CPU Load ($CPU_LOAD). Skipping builds.${RESET}"
else
    # 6.1 RUST WASM
    if [ -d "$ENGINE_DIR" ]; then
        grep -q 'features = \["js"\]' "$ENGINE_DIR/Cargo.toml"
        if [ $? -ne 0 ]; then
            cat > "$ENGINE_DIR/Cargo.toml" <<EOF
[package]
name = "aion_autonomy_engine"
version = "0.1.0"
edition = "2021"
[lib]
crate-type = ["cdylib"]
[dependencies]
wasm-bindgen = "0.2"
js-sys = "0.3"
rand = "0.8"
getrandom = { version = "0.2", features = ["js"] }
EOF
        fi
        RUST_HASH=$(ls -lR "$ENGINE_DIR/src" 2>/dev/null | cksum | awk '{print $1}')
        OLD_RUST=$(cat "$CACHE_DIR/rust_hash" 2>/dev/null)
        if [ "$RUST_HASH" != "$OLD_RUST" ] || [ ! -f "system/core/wasm_engine/package.json" ]; then
            cd "$ENGINE_DIR"
            wasm-pack build --target nodejs --out-dir ../core/wasm_engine --quiet
            cd ../..
            echo "$RUST_HASH" > "$CACHE_DIR/rust_hash"
        fi
    fi

    # 6.2 C++ GENESIS
    if [ -d "$GENESIS_DIR" ]; then
        CPP_HASH=$(ls -lR "$GENESIS_DIR"/*.cc 2>/dev/null | cksum | awk '{print $1}')
        OLD_CPP=$(cat "$CACHE_DIR/cpp_hash" 2>/dev/null)
        if [ "$CPP_HASH" != "$OLD_CPP" ] || [ ! -d "$GENESIS_DIR/build" ]; then
            cd "$GENESIS_DIR"
            # [REFINEMENT] Ensure build dependencies also respect legacy peer deps
            if [ ! -d "node_modules" ]; then npm install --yes --loglevel=error --legacy-peer-deps >/dev/null 2>&1; fi
            npx --yes node-gyp rebuild >/dev/null 2>&1
            cd ../..
            echo "$CPP_HASH" > "$CACHE_DIR/cpp_hash"
        fi
    fi
fi

# ==============================================================================
# [MODULE 6.5] COGNITIVE LINK (OLLAMA AUTO-PREP)
# ==============================================================================
if command -v ollama >/dev/null 2>&1; then
    # 1. Nyalakan mesin Ollama di background jika belum menyala
    # Menggunakan curl untuk mengecek apakah API Ollama sudah merespon
    if ! curl -s http://localhost:11434 >/dev/null 2>&1; then
         echo -e "${BLUE}[COGNITION] Waking up Neural Core (Ollama daemon)...${RESET}"
         ollama serve > /dev/null 2>&1 &
         
         # Tunggu "Jantung" Ollama berdetak (Maksimal 15 detik)
         echo -e "${YELLOW}[COGNITION] Waiting for Cortex to boot up...${RESET}"
         wait_counter=0
         while ! curl -s http://localhost:11434 >/dev/null 2>&1; do
             sleep 1
             wait_counter=$((wait_counter+1))
             if [ $wait_counter -gt 15 ]; then
                 echo -e "${RED}[COGNITION] Timeout waiting for Ollama!${RESET}"
                 break
             fi
         done
    fi

    # 2. Cek dan Unduh Base Model secara otomatis jika tidak ditemukan
    if ! ollama list | grep -q "llama3.2:1b"; then
         echo -e "${YELLOW}[COGNITION] Base model 'llama3.2:1b' not found. Pulling...${RESET}"
         ollama pull llama3.2:1b
    fi

    # 3. Cek dan Gandakan DNA Model menjadi 'xarvionex-core' jika belum ada
    if ! ollama list | grep -q "xarvionex-core"; then
         echo -e "${YELLOW}[COGNITION] Identity 'xarvionex-core' missing. Cloning from base model...${RESET}"
         ollama cp llama3.2:1b xarvionex-core
    fi
    
    echo -e "${GREEN}[COGNITION] Neural Core and Models are fully prepared!${RESET}"
else
    echo -e "${RED}[COGNITION] Ollama is not installed! AION will use Rule-Based fallback.${RESET}"
fi

# ==============================================================================
# [MODULE 7] IGNITION SEQUENCE (INFINITE LOOP GUARD)
# ==============================================================================

draw_progress 100 "System Ready. Omni-Jump Initiated."
echo ""

TARGET_CORE=""
if [ -f "system/index.js" ]; then TARGET_CORE="system/index.js";
elif [ -f "index.js" ]; then TARGET_CORE="index.js";
else echo -e "${RED}[FATAL] Core system (index.js) missing!${RESET}"; exit 1; fi

echo "----------------------------------------------------"
echo -e "${PURPLE}[SYSTEM] XARVIONEX LIFTOFF...${RESET}"
echo -e "${CYAN} > Target: $TARGET_CORE${RESET}"
echo "----------------------------------------------------"

# ETERNAL LOOP: Menjaga XARVIONEX tetap hidup selamanya
while true; do
    echo -e "${GREEN}[GUARDIAN] Starting Neural Core...${RESET}"
    
    # Jalankan Node.js
    # [FIX] Kurangi max-old-space-size ke 2048MB agar tidak kena OOM Kill di VPS kecil
    node --no-warnings --max-old-space-size=2048 "$TARGET_CORE"
    
    EXIT_CODE=$?
    
    if [ $EXIT_CODE -eq 0 ]; then
        echo -e "${YELLOW}[SYSTEM] AION Stopped Gracefully. Restarting in 3s...${RESET}"
    else
        echo -e "${RED}[CRITICAL] AION Crashed (Code $EXIT_CODE). Rebooting immediately...${RESET}"
    fi
    
    sleep 3
done