class Solution:
    def flipLights(self, n: int, presses: int) -> int:
        # The pattern of all four buttons repeats every 6 bulbs, so the first 6 decide everything.
        m = min(n, 6)
        masks = [0, 0, 0, 0]  # which of the first m bulbs each button flips (bit i = bulb i + 1)
        for i in range(m):
            label = i + 1
            masks[0] |= 1 << i
            if label % 2 == 0:
                masks[1] |= 1 << i
            if label % 2 == 1:
                masks[2] |= 1 << i
            if label % 3 == 1:
                masks[3] |= 1 << i
        states = set()
        # Pressing a button twice cancels out, so only the parity of each button matters.
        for choice in range(16):
            used = bin(choice).count("1")
            # 'used' presses are needed; the rest must pair up (same button twice) to cancel.
            if used > presses or (presses - used) % 2 == 1:
                continue
            state = 0
            for b in range(4):
                if choice >> b & 1:
                    state ^= masks[b]
            states.add(state)
        return len(states)
