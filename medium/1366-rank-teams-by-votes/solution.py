from typing import List


class Solution:
    def rankTeams(self, votes: List[str]) -> str:
        m = len(votes[0])
        # rank[team][p] = how many voters put the team in position p.
        rank = {team: [0] * m for team in votes[0]}
        for vote in votes:
            for p, team in enumerate(vote):
                rank[team][p] += 1
        # More votes at an earlier position wins; ties fall back to the letter.
        order = sorted(votes[0], key=lambda t: ([-c for c in rank[t]], t))
        return "".join(order)
