#!/usr/bin/env bash
set -euo pipefail
base=https://docs.openauthcert.org
for path in '/branding/BADGE_USAGE' '/branding/BRAND_USAGE_GUIDELINES' '/docs/badge-usage' '/docs/faq' '/docs/governance' '/docs/' '/docs/operations' '/docs/review-criteria' '/docs/spec' '/docs/trust' '/governance/ADVISORY_BOARD_CHARTER' '/governance/CONFLICT_OF_INTEREST' '/governance/GOVERNANCE' '/governance/INDEPENDENCE_POLICY' '/governance/' '/' '/partnerships/PARTNERS' '/partnerships/PARTNERSHIP_AGREEMENT' '/partnerships/PARTNERSHIP_CHARTER' '/partnerships/PARTNERSHIP_FRAMEWORK' '/partnerships/PARTNERSHIP_PROSPECTUS' '/partnerships/PARTNER_CODE_OF_CONDUCT' '/partnerships/README' '/sponsorship/SPONSORSHIP_POLICY' '/strategy/ECOSYSTEM_ROADMAP' '/strategy/STRATEGIC_MASTER_PLAN_2027' /sitemap.xml; do
  curl --fail --silent --show-error --location --retry 5 --retry-all-errors --retry-delay 5 --max-time 30 "$base$path" -o /dev/null
  echo "OK $path"
done
