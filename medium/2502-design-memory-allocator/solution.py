class Allocator:
    def __init__(self, n: int):
        # mem[i] = id of the block that owns unit i, 0 when free
        self.mem = [0] * n

    def allocate(self, size: int, mID: int) -> int:
        run = 0
        for i, owner in enumerate(self.mem):
            run = run + 1 if owner == 0 else 0
            if run == size:
                start = i - size + 1
                for j in range(start, i + 1):
                    self.mem[j] = mID
                return start
        return -1

    def freeMemory(self, mID: int) -> int:
        freed = 0
        for i, owner in enumerate(self.mem):
            if owner == mID:
                self.mem[i] = 0
                freed += 1
        return freed
