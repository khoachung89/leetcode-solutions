from typing import Dict, List


class Solution:
    def maxAmount(self, initialCurrency: str, pairs1: List[List[str]], rates1: List[float],
                  pairs2: List[List[str]], rates2: List[float]) -> float:
        # value[c] = how many units of c one unit of initialCurrency buys on that day's graph
        def values(pairs: List[List[str]], rates: List[float]) -> Dict[str, float]:
            graph: Dict[str, list] = {}
            for (a, b), r in zip(pairs, rates):
                graph.setdefault(a, []).append((b, r))
                graph.setdefault(b, []).append((a, 1.0 / r))
            value = {initialCurrency: 1.0}
            stack = [initialCurrency]
            while stack:
                cur = stack.pop()
                for nxt, r in graph.get(cur, []):
                    if nxt not in value:
                        value[nxt] = value[cur] * r
                        stack.append(nxt)
            return value

        day1 = values(pairs1, rates1)
        day2 = values(pairs2, rates2)
        best = 1.0
        for c, amount in day1.items():
            if c in day2:
                # convert to c on day 1, then back from c to the start currency on day 2
                best = max(best, amount / day2[c])
        return best
