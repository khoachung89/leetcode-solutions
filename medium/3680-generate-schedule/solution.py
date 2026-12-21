from typing import List


class Solution:
    def generateSchedule(self, n: int) -> List[List[int]]:
        if n < 5:
            return []  # two back-to-back matches need 4 teams each time; n <= 4 runs out of pairs
        schedule = []
        # Matches (i, i + d) for gaps d = 2 .. n-2: consecutive i never share a team.
        for d in range(2, n - 1):
            for i in range(n):
                schedule.append([i, (i + d) % n])
        # Gaps 1 and n-1 are the neighbouring pairs (e, e+1) in both directions.
        # Order the "edges" e so that consecutive ones are never adjacent on the cycle.
        if n % 2 == 1:
            edges = [(2 * k) % n for k in range(n)]
            first, second = edges, edges
        else:
            evens = list(range(0, n, 2))
            odds = list(range(1, n, 2))
            first = evens + odds
            second = evens[1:] + evens[:1] + odds[1:] + odds[:1]
        for e in first:
            schedule.append([e, (e + 1) % n])
        for e in second:
            schedule.append([(e + 1) % n, e])
        return schedule
