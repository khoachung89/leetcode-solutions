from typing import List


class Solution:
    def distinctNames(self, ideas: List[str]) -> int:
        # groups[c]: set of suffixes (word without its first letter) that start with letter c
        groups = [set() for _ in range(26)]
        for w in ideas:
            groups[ord(w[0]) - 97].add(w[1:])
        total = 0
        for a in range(26):
            if not groups[a]:
                continue
            for b in range(a + 1, 26):
                if not groups[b]:
                    continue
                common = len(groups[a] & groups[b])
                # a suffix shared by both groups makes a swapped word that already exists
                total += 2 * (len(groups[a]) - common) * (len(groups[b]) - common)
        return total
