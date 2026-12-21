class Solution:
    def clearStars(self, s: str) -> str:
        stacks = [[] for _ in range(26)]  # positions of each letter still kept
        removed = [False] * len(s)
        for i, ch in enumerate(s):
            if ch == '*':
                removed[i] = True
                for c in range(26):  # smallest letter present, its latest copy
                    if stacks[c]:
                        removed[stacks[c].pop()] = True
                        break
            else:
                stacks[ord(ch) - 97].append(i)
        return "".join(ch for i, ch in enumerate(s) if not removed[i])
