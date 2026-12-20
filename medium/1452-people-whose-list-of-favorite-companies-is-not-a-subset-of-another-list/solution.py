from typing import List


class Solution:
    def peopleIndexes(self, favoriteCompanies: List[List[str]]) -> List[int]:
        sets = [set(lst) for lst in favoriteCompanies]
        n = len(sets)
        result = []
        for i in range(n):
            covered = False
            for j in range(n):
                # A bigger list is the only kind that can contain list i (lists hold distinct names).
                if j != i and len(sets[j]) > len(sets[i]) and sets[i] <= sets[j]:
                    covered = True
                    break
            if not covered:
                result.append(i)
        return result
