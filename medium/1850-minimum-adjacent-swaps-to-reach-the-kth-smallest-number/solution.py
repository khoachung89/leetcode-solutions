class Solution:
    def getMinSwaps(self, num: str, k: int) -> int:
        def next_permutation(a: list) -> None:
            i = len(a) - 2
            while a[i] >= a[i + 1]:
                i -= 1
            j = len(a) - 1
            while a[j] <= a[i]:
                j -= 1
            a[i], a[j] = a[j], a[i]
            a[i + 1:] = reversed(a[i + 1:])

        target = list(num)
        for _ in range(k):
            next_permutation(target)  # a k-th larger one is guaranteed to exist

        cur = list(num)
        swaps = 0
        for i in range(len(cur)):
            j = i
            while cur[j] != target[i]:  # nearest matching digit
                j += 1
            while j > i:  # bubble it left
                cur[j], cur[j - 1] = cur[j - 1], cur[j]
                j -= 1
                swaps += 1
        return swaps
