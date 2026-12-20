from collections import defaultdict
from typing import List


class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        groups = defaultdict(list)  # sorted letters -> words with those letters
        for word in strs:
            groups["".join(sorted(word))].append(word)
        return list(groups.values())
