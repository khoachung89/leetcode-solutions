class Solution:
    def generateString(self, str1: str, str2: str) -> str:
        n, m = len(str1), len(str2)
        word = [""] * (n + m - 1)
        fixed = [False] * (n + m - 1)
        # 1) every 'T' forces a copy of str2
        for i, c in enumerate(str1):
            if c == "T":
                for j in range(m):
                    if fixed[i + j] and word[i + j] != str2[j]:
                        return ""
                    word[i + j] = str2[j]
                    fixed[i + j] = True
        # 2) free cells start as the smallest letter
        for p in range(len(word)):
            if not fixed[p]:
                word[p] = "a"
        # 3) break every 'F' window that still equals str2
        for i, c in enumerate(str1):
            if c != "F":
                continue
            if all(word[i + j] == str2[j] for j in range(m)):
                for p in range(i + m - 1, i - 1, -1):
                    if not fixed[p]:
                        word[p] = "b"  # was 'a', so the window now differs
                        break
                else:
                    return ""
        return "".join(word)
