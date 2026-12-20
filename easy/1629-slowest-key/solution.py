from typing import List


class Solution:
    def slowestKey(self, releaseTimes: List[int], keysPressed: str) -> str:
        best_key, best_dur = keysPressed[0], releaseTimes[0]
        for i in range(1, len(releaseTimes)):
            dur = releaseTimes[i] - releaseTimes[i - 1]
            key = keysPressed[i]
            if dur > best_dur or (dur == best_dur and key > best_key):
                best_key, best_dur = key, dur
        return best_key
