from typing import List


class Solution:
    def supersequences(self, words: List[str]) -> List[List[int]]:
        # Compress the letters that occur into indexes 0..m-1.
        letters = sorted({c for w in words for c in w})
        idx = {c: i for i, c in enumerate(letters)}
        m = len(letters)
        out = [0] * m  # out[u]: bitmask of letters that must follow u
        for w in words:
            out[idx[w[0]]] |= 1 << idx[w[1]]  # "aa" gives a self-loop

        # dag[mask]: the letters in mask can each appear once, in some order that
        # satisfies every word among them (the induced graph is acyclic).
        full = 1 << m
        dag = [False] * full
        dag[0] = True
        for mask in range(1, full):
            rest = mask
            while rest:
                low = rest & -rest
                v = low.bit_length() - 1
                # v can go last if nothing in mask must follow it.
                if out[v] & mask == 0 and dag[mask ^ low]:
                    dag[mask] = True
                    break
                rest ^= low

        # Letters outside the single-use set appear twice (once at each end),
        # so the shortest supersequences keep the largest acyclic sets.
        best = max(bin(mask).count("1") for mask in range(full) if dag[mask])
        result = []
        for mask in range(full):
            if dag[mask] and bin(mask).count("1") == best:
                freq = [0] * 26
                for i, c in enumerate(letters):
                    freq[ord(c) - 97] = 1 if mask >> i & 1 else 2
                result.append(freq)
        return result
