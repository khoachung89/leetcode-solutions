class Solution:
    def minNumberOfFrogs(self, croakOfFrogs: str) -> int:
        stage = {"c": 0, "r": 1, "o": 2, "a": 3, "k": 4}
        waiting = [0] * 5  # waiting[i] = frogs whose next letter is "croak"[i]
        active = best = 0
        for ch in croakOfFrogs:
            i = stage.get(ch)
            if i is None:
                return -1
            if i == 0:
                active += 1  # a new croak starts (reusing a finished frog if any)
                best = max(best, active)
            else:
                if waiting[i] == 0:
                    return -1  # no frog is ready to say this letter
                waiting[i] -= 1
            if i == 4:
                active -= 1  # croak finished; this frog is free again
            else:
                waiting[i + 1] += 1
        return best if active == 0 else -1
