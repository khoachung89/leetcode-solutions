class Solution:
    def longestDiverseString(self, a: int, b: int, c: int) -> str:
        # Greedy: at each step write the letter with the most copies left, unless the last
        # two letters are already that letter; then fall back to the next one. Stop when
        # no letter can be written.
        left = {"a": a, "b": b, "c": c}
        out = []
        while True:
            for ch in sorted(left, key=lambda k: -left[k]):
                if left[ch] == 0:
                    return "".join(out)
                if len(out) >= 2 and out[-1] == ch and out[-2] == ch:
                    continue
                out.append(ch)
                left[ch] -= 1
                break
            else:
                return "".join(out)
