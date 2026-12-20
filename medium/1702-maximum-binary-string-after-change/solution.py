class Solution:
    def maximumBinaryString(self, binary: str) -> str:
        first = binary.find("0")
        if first == -1:
            return binary
        zeros = binary.count("0")
        # Every zero can be gathered into one block starting at `first`, and that
        # block of z zeros collapses to z - 1 ones followed by a single zero.
        n = len(binary)
        pos = first + zeros - 1
        return "1" * pos + "0" + "1" * (n - pos - 1)
