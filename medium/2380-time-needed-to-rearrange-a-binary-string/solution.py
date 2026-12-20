class Solution:
    def secondsToRemoveOccurrences(self, s: str) -> int:
        zeros = 0  # zeros seen so far: each one must end up to the right of this '1'
        time = 0   # second at which the latest '1' reaches its final place
        for c in s:
            if c == "0":
                zeros += 1
            elif zeros > 0:
                # This '1' needs at least `zeros` moves, and must arrive at least
                # one second after the '1' in front of it (they cannot overlap).
                time = max(time + 1, zeros)
        return time
