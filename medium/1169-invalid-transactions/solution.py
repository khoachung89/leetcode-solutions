from collections import defaultdict
from typing import List


class Solution:
    def invalidTransactions(self, transactions: List[str]) -> List[str]:
        parsed = []
        by_name = defaultdict(list)  # name -> indexes of its transactions
        for idx, t in enumerate(transactions):
            name, time, amount, city = t.split(",")
            parsed.append((name, int(time), int(amount), city))
            by_name[name].append(idx)
        bad = [False] * len(transactions)
        for idx, (name, time, amount, city) in enumerate(parsed):
            if amount > 1000:
                bad[idx] = True
                continue
            for other in by_name[name]:
                _, t2, _, c2 = parsed[other]
                if c2 != city and abs(t2 - time) <= 60:
                    bad[idx] = True
                    break
        return [t for idx, t in enumerate(transactions) if bad[idx]]
