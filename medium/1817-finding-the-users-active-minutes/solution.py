from typing import List


class Solution:
    def findingUsersActiveMinutes(self, logs: List[List[int]], k: int) -> List[int]:
        minutes = {}  # user id -> set of distinct minutes
        for user, t in logs:
            minutes.setdefault(user, set()).add(t)
        answer = [0] * k
        for s in minutes.values():
            answer[len(s) - 1] += 1
        return answer
