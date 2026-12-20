from collections import Counter


class Solution:
    def frequencySort(self, s: str) -> str:
        count = Counter(s)
        # buckets[f] = characters that occur exactly f times (f is at most len(s)).
        buckets = [[] for _ in range(len(s) + 1)]
        for ch, f in count.items():
            buckets[f].append(ch)
        parts = []
        for f in range(len(s), 0, -1):
            for ch in buckets[f]:
                parts.append(ch * f)
        return "".join(parts)
