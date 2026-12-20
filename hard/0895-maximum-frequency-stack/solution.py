from collections import defaultdict


class FreqStack:
    def __init__(self):
        self.freq = defaultdict(int)  # value -> how many copies are in the stack
        self.group = defaultdict(list)  # f -> stack of values pushed when their count became f
        self.max_freq = 0

    def push(self, val: int) -> None:
        self.freq[val] += 1
        f = self.freq[val]
        self.max_freq = max(self.max_freq, f)
        self.group[f].append(val)

    def pop(self) -> int:
        val = self.group[self.max_freq].pop()  # most recent among the most frequent
        self.freq[val] -= 1
        if not self.group[self.max_freq]:
            self.max_freq -= 1
        return val
