from bisect import bisect_right
from typing import List


class TopVotedCandidate:
    def __init__(self, persons: List[int], times: List[int]):
        self.times = times
        self.leaders = []  # leader right after each vote
        votes = {}
        leader = -1
        for p in persons:
            votes[p] = votes.get(p, 0) + 1
            if leader == -1 or votes[p] >= votes[leader]:  # ties go to the latest vote
                leader = p
            self.leaders.append(leader)

    def q(self, t: int) -> int:
        i = bisect_right(self.times, t) - 1  # last vote at or before t
        return self.leaders[i]
