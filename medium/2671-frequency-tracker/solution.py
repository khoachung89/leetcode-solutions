class FrequencyTracker:
    def __init__(self):
        self.count = {}     # number -> how many times it is stored
        self.freq = {}      # frequency f -> how many numbers are stored exactly f times

    def _move(self, number: int, delta: int) -> None:
        old = self.count.get(number, 0)
        new = old + delta
        if old:
            self.freq[old] -= 1
        if new:
            self.freq[new] = self.freq.get(new, 0) + 1
        self.count[number] = new

    def add(self, number: int) -> None:
        self._move(number, 1)

    def deleteOne(self, number: int) -> None:
        if self.count.get(number, 0) > 0:
            self._move(number, -1)

    def hasFrequency(self, frequency: int) -> bool:
        return self.freq.get(frequency, 0) > 0
