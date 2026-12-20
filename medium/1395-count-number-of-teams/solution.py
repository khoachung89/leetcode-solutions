from typing import List


class Solution:
    def numTeams(self, rating: List[int]) -> int:
        n = len(rating)
        teams = 0
        for j in range(1, n - 1):
            mid = rating[j]
            less_left = sum(1 for i in range(j) if rating[i] < mid)
            greater_left = j - less_left  # ratings are distinct
            less_right = sum(1 for k in range(j + 1, n) if rating[k] < mid)
            greater_right = (n - 1 - j) - less_right
            # j is the middle soldier of an increasing or a decreasing team.
            teams += less_left * greater_right + greater_left * less_right
        return teams
