from collections import Counter


class Solution:
    def majorityFrequencyGroup(self, s: str) -> str:
        freq = Counter(s)
        groups = {}
        for ch in sorted(freq):
            groups.setdefault(freq[ch], []).append(ch)
        # Most characters wins; on a tie the larger frequency wins.
        best = max(groups, key=lambda f: (len(groups[f]), f))
        return "".join(groups[best])
