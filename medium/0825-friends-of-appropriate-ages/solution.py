from typing import List


class Solution:
    def numFriendRequests(self, ages: List[int]) -> int:
        count = [0] * 121
        for age in ages:
            count[age] += 1
        prefix = [0] * 121  # prefix[a] = number of people aged <= a
        for a in range(1, 121):
            prefix[a] = prefix[a - 1] + count[a]

        total = 0
        for a in range(15, 121):  # below 15 nobody qualifies (a // 2 + 7 >= a)
            if count[a] == 0:
                continue
            # x may ask y when a // 2 + 7 < age(y) <= a
            in_range = prefix[a] - prefix[a // 2 + 7]
            total += count[a] * (in_range - 1)  # minus 1: nobody asks themselves
        return total
