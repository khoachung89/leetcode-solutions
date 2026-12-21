from collections import Counter
from typing import List


class Solution:
    def shortestSubstrings(self, arr: List[str]) -> List[str]:
        # how many strings of arr contain each substring (each string counted once)
        owners = Counter()
        for w in arr:
            owners.update({w[i:j] for i in range(len(w)) for j in range(i + 1, len(w) + 1)})
        result = []
        for w in arr:
            best = ""
            for length in range(1, len(w) + 1):
                for i in range(len(w) - length + 1):
                    sub = w[i:i + length]
                    if owners[sub] == 1 and (best == "" or sub < best):
                        best = sub
                if best:
                    break  # shortest length found
            result.append(best)
        return result
