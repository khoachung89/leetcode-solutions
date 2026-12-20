from typing import List

# LeetCode's Master API (the test harness passes one in; see tools/structures.py):
# class Master:
#     def guess(self, word: str) -> int:  # matching positions with the secret, -1 if word is not in the list


class Solution:
    def findSecretWord(self, words: List[str], master: "Master") -> None:  # noqa: F821
        def matches(a: str, b: str) -> int:
            return sum(x == y for x, y in zip(a, b))

        size = len(words[0]) if words else 0
        candidates = list(words)  # words still consistent with every reply
        while candidates:
            # Minimax: pick the word whose largest group of candidates (grouped by the reply it
            # would get) is smallest, so even the worst reply leaves few candidates. Any word may
            # be the probe while more than two candidates remain; on a tie a candidate is
            # preferred, because it might be the secret itself.
            pool = words if len(candidates) > 2 else candidates
            alive = set(candidates)
            best, best_key = None, None
            for w in pool:
                groups = [0] * (size + 1)
                for v in candidates:
                    groups[matches(w, v)] += 1
                key = (max(groups), w not in alive)
                if best_key is None or key < best_key:
                    best, best_key = w, key
            m = master.guess(best)
            if m == size:
                return
            # The secret shares exactly m positions with the probe.
            candidates = [v for v in candidates if v != best and matches(best, v) == m]
