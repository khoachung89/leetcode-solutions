class Solution:
    def getMaxRepetitions(self, s1: str, n1: int, s2: str, n2: int) -> int:
        # After each copy of s1, remember where we are inside s2 (index) and how many
        # whole copies of s2 were matched so far. The index can take only len(s2)
        # values, so it repeats within len(s2) + 1 copies, and from then on the
        # pattern is periodic.
        seen = {}  # index in s2 -> (copies of s1 used, copies of s2 matched)
        index = count = 0
        used = 0
        while used < n1:
            for ch in s1:
                if ch == s2[index]:
                    index += 1
                    if index == len(s2):
                        index = 0
                        count += 1
            used += 1
            if index in seen:
                prev_used, prev_count = seen[index]
                period_used = used - prev_used
                period_count = count - prev_count
                cycles = (n1 - used) // period_used
                used += cycles * period_used
                count += cycles * period_count
                seen.clear()  # finish the few leftover copies one by one
            else:
                seen[index] = (used, count)
        return count // n2
