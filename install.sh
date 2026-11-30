#!/usr/bin/env bash
# Haven Food installer: builds www/zips.js (ZIP code -> USDA hardiness zone). Safe to re-run.
#   ./install.sh             download the 2023 USDA ZIP listings (needs the internet this once)
#   ./install.sh --offline   use the CSV files you already put in data/ (no internet at all)
# Then either serve it:  docker compose up -d   (port HAVEN_FOOD_PORT in .env, default 8096)
#        or just open:   www/index.html in a browser on this computer
# If no listing can be had, the page still works: a ZIP finds the state and you pick the zone.
# Zone data: 2023 USDA Plant Hardiness Zone Map ZIP listings, PRISM Climate Group, Oregon State University.
# Author: kultrshok
set -euo pipefail

prism_base_url="https://prism.oregonstate.edu/phzm/data/2023"
# the contiguous US, then Hawaii and Alaska, which PRISM publishes as their own tables
listing_us="phzm_us_zipcode_2023.csv"
listing_hi="phzm_hi_zipcode_2023.csv"
listing_ak="phzm_ak_zipcode_2023.csv"
port_default=8096

offline_only=0
for argument in "$@"; do
	case "$argument" in
		--offline) offline_only=1 ;;
		-h|--help) sed -n '2,8p' "$0"; exit 0 ;;
		*) echo "Unknown option: $argument (try --help)"; exit 1 ;;
	esac
done

cd "$(dirname "$0")"

need_tool() {
	command -v "$1" >/dev/null || { echo "Missing $1. On Debian, Ubuntu or Raspberry Pi OS: sudo apt install -y $2"; exit 1; }
}
need_tool awk gawk
[ $offline_only -eq 1 ] || need_tool curl curl

work_dir=$(mktemp -d)
trap 'rm -rf "$work_dir"' EXIT

# Puts one listing in the work folder: from data/ if it's there, otherwise downloaded (unless --offline).
# Prints the file's path when it has one; prints nothing when it doesn't.
get_listing() {
	local listing_name="$1"
	if [ -s "data/$listing_name" ]; then
		cp "data/$listing_name" "$work_dir/$listing_name"
		echo "$work_dir/$listing_name"
	elif [ $offline_only -eq 0 ] && curl -fsSL --max-time 120 -o "$work_dir/$listing_name" "$prism_base_url/$listing_name"; then
		echo "$work_dir/$listing_name"
	fi
}

echo "== ZIP zone table"
zip_files=()
listing_path=$(get_listing "$listing_us" || true)
if [ -n "$listing_path" ]; then
	zip_files+=("$listing_path")
	listing_path=$(get_listing "$listing_hi" || true)
	if [ -n "$listing_path" ]; then zip_files+=("$listing_path"); else echo "WARNING: no Hawaii listing. Hawaii ZIPs will ask for a zone by hand."; fi
	listing_path=$(get_listing "$listing_ak" || true)
	if [ -n "$listing_path" ]; then zip_files+=("$listing_path"); else echo "WARNING: no Alaska listing. Alaska ZIPs will ask for a zone by hand."; fi
	# Columns are found by header name (per file), so a reordered file still works.
	# Only 5-digit ZIPs and zones like 9b get through, so nothing odd in a CSV can reach the page.
	awk -F',' '
		FNR == 1 {
			zip_col = 0
			zone_col = 0
			for (i = 1; i <= NF; i++) {
				name = tolower($i)
				gsub(/["\r ]/, "", name)
				if (name == "zipcode" || name == "zip") { zip_col = i }
				if (name == "zone") { zone_col = i }
			}
			if (!zip_col || !zone_col) { print "header not recognised in " FILENAME ": " $0 > "/dev/stderr"; exit 2 }
			if (!started) { printf "window.HF_ZIPS={"; started = 1 }
			next
		}
		{
			zip = $zip_col
			zone = $zone_col
			gsub(/["\r ]/, "", zip)
			gsub(/["\r ]/, "", zone)
			while (length(zip) < 5) { zip = "0" zip }
			if (zip ~ /^[0-9][0-9][0-9][0-9][0-9]$/ && zone ~ /^[0-9][0-9]?[ab]$/) {
				printf "%s\"%s\":\"%s\"", (count++ ? "," : ""), zip, zone
			}
		}
		END { print "};"; print count " ZIP codes kept" > "/dev/stderr" }
	' "${zip_files[@]}" > "$work_dir/zips.js"
	cp "$work_dir/zips.js" www/zips.js
	echo "Built www/zips.js"
else
	if [ $offline_only -eq 1 ]; then
		echo "WARNING: --offline and no data/$listing_us. ZIP lookup will find the state only; the zone picker still works."
	else
		echo "WARNING: could not download the ZIP listing. ZIP lookup will find the state only; the zone picker still works."
	fi
	[ -f www/zips.js ] || echo "window.HF_ZIPS=null;" > www/zips.js
fi

chmod -R a+rX www nginx
[ -f .env ] || { cp .env.example .env; echo "Created .env from .env.example"; }

port=$(grep -E '^HAVEN_FOOD_PORT=[0-9]{2,5}$' .env | cut -d= -f2 || true)
port=${port:-$port_default}
if command -v docker >/dev/null && command -v ss >/dev/null && ss -ltn | awk '{print $4}' | grep -qE "[:.]$port\$"; then
	if ! docker ps --format '{{.Names}}' 2>/dev/null | grep -qx haven-food; then
		echo "WARNING: port $port is already in use by something else. Change HAVEN_FOOD_PORT in .env."
	fi
fi

echo
echo "Next, either:"
echo "  docker compose up -d        then open http://<this-computer>:$port"
echo "  or open www/index.html in a browser on this computer (no server needed)"
