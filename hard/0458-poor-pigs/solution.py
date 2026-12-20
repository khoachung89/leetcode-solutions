class Solution:
    def poorPigs(self, buckets: int, minutesToDie: int, minutesToTest: int) -> int:
        # A pig can show T + 1 outcomes: it dies after round 1, 2, ..., T, or it survives.
        states = minutesToTest // minutesToDie + 1
        pigs = 0
        capacity = 1  # states ** pigs buckets can be told apart
        while capacity < buckets:
            capacity *= states
            pigs += 1
        return pigs
