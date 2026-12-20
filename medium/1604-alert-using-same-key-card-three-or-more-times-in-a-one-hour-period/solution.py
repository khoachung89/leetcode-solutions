from collections import defaultdict
from typing import List


class Solution:
    def alertNames(self, keyName: List[str], keyTime: List[str]) -> List[str]:
        # Group every badge use by worker, as minutes since midnight.
        uses = defaultdict(list)
        for name, t in zip(keyName, keyTime):
            uses[name].append(int(t[:2]) * 60 + int(t[3:]))
        result = []
        for name, times in uses.items():
            times.sort()
            # Three uses within an hour exist iff some use and the one two places later are <= 60 apart.
            if any(times[i] - times[i - 2] <= 60 for i in range(2, len(times))):
                result.append(name)
        result.sort()
        return result
