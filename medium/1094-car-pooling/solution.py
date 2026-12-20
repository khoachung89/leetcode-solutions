from typing import List


class Solution:
    def carPooling(self, trips: List[List[int]], capacity: int) -> bool:
        change = [0] * 1002  # change[x] = passengers boarding minus leaving at km x
        for people, start, stop in trips:
            change[start] += people
            change[stop] -= people  # they leave at stop, so the seat is free there
        load = 0
        for delta in change:
            load += delta
            if load > capacity:
                return False
        return True
