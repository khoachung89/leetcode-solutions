class Solution:
    def maxSubstringLength(self, s: str, k: int) -> bool:
        if k == 0:
            return True
        n = len(s)
        first, last = {}, {}
        for i, ch in enumerate(s):
            first.setdefault(ch, i)
            last[ch] = i
        intervals = []
        for ch, start in first.items():
            end = last[ch]
            i = start
            ok = True
            while i <= end:
                if first[s[i]] < start:
                    ok = False
                    break
                end = max(end, last[s[i]])
                i += 1
            if ok and not (start == 0 and end == n - 1):
                intervals.append((end, start))
        intervals.sort()
        count, prev_end = 0, -1
        for end, start in intervals:
            if start > prev_end:
                count += 1
                prev_end = end
        return count >= k
