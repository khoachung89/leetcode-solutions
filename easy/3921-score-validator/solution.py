from typing import List


class Solution:
    def scoreValidator(self, events: List[str]) -> List[int]:
        score = 0
        counter = 0
        for e in events:
            if e == "W":
                counter += 1
                if counter == 10:
                    break
            elif e == "WD" or e == "NB":
                score += 1
            else:
                score += int(e)
        return [score, counter]
