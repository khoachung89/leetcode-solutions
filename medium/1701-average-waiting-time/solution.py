from typing import List


class Solution:
    def averageWaitingTime(self, customers: List[List[int]]) -> float:
        clock = 0  # moment the chef becomes free
        total_wait = 0
        for arrival, prep in customers:
            clock = max(clock, arrival) + prep  # start when both chef and customer are ready
            total_wait += clock - arrival
        return total_wait / len(customers)
