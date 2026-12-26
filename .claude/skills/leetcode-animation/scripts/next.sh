#!/usr/bin/env bash
# next.sh [easy|medium|hard|all] [how many] [desc] : problems on main with no animation and no animation/<id> branch
# desc = highest number first, for when someone else is working upward
cd "$(git rev-parse --show-toplevel)" || exit 1
git fetch -q origin main || git fetch -q origin main || exit 1
want=${1:-easy}; n=${2:-12}; [ "$want" = all ] && want='easy|medium|hard'
taken=$(git ls-remote --heads origin 'refs/heads/animation/*' | sed 's|.*/animation/||' | tr '\n' ' ')
list=$(git ls-tree -r --name-only origin/main | awk -v want="^($want)$" -v taken="$taken" '
  BEGIN { k = split(taken, t, " "); for (i = 1; i <= k; i++) skip[t[i]] = 1 }
  /^tools\/anim\/[0-9]+\.js$/ { skip[substr($0, 12, 4)] = 1; next }
  { split($0, p, "/") }
  p[1] ~ want { id = substr(p[2], 1, 4); if (p[3] == "animation.html") skip[id] = 1; if (p[3] == "solution.py") name[id] = p[1] "/" p[2] }
  END { for (id in name) if (!(id in skip)) print id, name[id] }' | sort ${3:+-r})
echo "$(grep -c . <<<"$list") left"
head -n "$n" <<<"$list"
