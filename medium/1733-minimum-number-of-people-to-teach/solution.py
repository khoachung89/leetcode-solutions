from typing import List


class Solution:
    def minimumTeachings(self, n: int, languages: List[List[int]], friendships: List[List[int]]) -> int:
        known = [set(langs) for langs in languages]
        # users who are in at least one friendship without a shared language
        stuck = set()
        for u, v in friendships:
            if known[u - 1].isdisjoint(known[v - 1]):
                stuck.add(u - 1)
                stuck.add(v - 1)
        if not stuck:
            return 0
        # teach the language already known by the most stuck users
        speakers = [0] * (n + 1)
        for user in stuck:
            for lang in known[user]:
                speakers[lang] += 1
        return len(stuck) - max(speakers)
