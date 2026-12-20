class Solution:
    def getHappyString(self, n: int, k: int) -> str:
        block = 1 << (n - 1)  # happy strings that share a fixed first letter
        if k > 3 * block:
            return ""
        k -= 1  # 0-based rank
        first = k // block
        out = ["abc"[first]]
        k %= block
        for _ in range(n - 1):
            block >>= 1
            options = [c for c in "abc" if c != out[-1]]  # two letters, in order
            out.append(options[k // block])
            k %= block
        return "".join(out)
