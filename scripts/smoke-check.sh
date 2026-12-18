#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${1:-https://benweston.site}"
BASE_URL="${BASE_URL%/}"

MAX_ATTEMPTS=4
RETRY_DELAY=3

failures=0

check_status() {
	local path="$1"
	local expected_status="$2"
	local expected_location="${3:-}"
	local url="${BASE_URL}${path}"
	local attempt=1
	local headers status location

	while (( attempt <= MAX_ATTEMPTS )); do
		headers="$(curl -sSI --max-time 15 "$url" | tr -d '\r' || true)"
		status="$(printf '%s\n' "$headers" | awk 'toupper($1) ~ /^HTTP\// { code=$2 } END { print code }')"
		location="$(printf '%s\n' "$headers" | awk 'tolower($1) == "location:" { loc=$2 } END { print loc }')"

		if [[ "$status" == "$expected_status" ]]; then
			if [[ -z "$expected_location" || "$location" == "$expected_location" || "$location" == "${BASE_URL}${expected_location}" ]]; then
				printf 'PASS  %s -> HTTP %s%s\n' "$url" "$status" "${location:+ (Location: $location)}"
				return 0
			fi
		fi

		if (( attempt < MAX_ATTEMPTS )); then
			sleep "$RETRY_DELAY"
		fi
		(( attempt++ ))
	done

	printf 'FAIL  %s -> got HTTP %s (expected %s)%s\n' \
		"$url" "${status:-none}" "$expected_status" \
		"${expected_location:+ [location: ${location:-none}, expected: ${expected_location}]}" >&2
	failures=$(( failures + 1 ))
}

check_security_headers() {
	if [[ "$BASE_URL" != https://* ]]; then
		return 0
	fi
	local headers
	headers="$(curl -sSI --max-time 15 "${BASE_URL}/" | tr -d '\r' || true)"

	local required_headers=(
		"strict-transport-security"
		"content-security-policy"
		"x-content-type-options"
		"x-frame-options"
		"referrer-policy"
		"permissions-policy"
	)

	local header
	for header in "${required_headers[@]}"; do
		if printf '%s\n' "$headers" | grep -qi "^${header}:"; then
			printf 'PASS  %s/ -> %s header present\n' "$BASE_URL" "$header"
		else
			printf 'FAIL  %s/ -> missing %s header\n' "$BASE_URL" "$header" >&2
			failures=$(( failures + 1 ))
		fi
	done
}

printf 'Running post-deploy smoke checks against %s\n' "$BASE_URL"

check_status "/" "200"
check_status "/about" "200"
check_status "/experience" "200"
check_status "/robots.txt" "200"
check_status "/sitemap-index.xml" "200"
check_status "/home" "301" "/"
check_status "/projects" "301" "/#projects"
check_security_headers

if (( failures > 0 )); then
	printf 'Smoke check failed with %d error(s).\n' "$failures" >&2
	exit 1
fi

printf 'All smoke checks passed.\n'
