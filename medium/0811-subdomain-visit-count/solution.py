from collections import Counter
from typing import List


class Solution:
    def subdomainVisits(self, cpdomains: List[str]) -> List[str]:
        counts = Counter()
        for entry in cpdomains:
            num, domain = entry.split(" ")
            visits = int(num)
            parts = domain.split(".")
            for i in range(len(parts)):
                counts[".".join(parts[i:])] += visits  # every suffix is a (sub)domain
        return [f"{c} {d}" for d, c in counts.items()]
