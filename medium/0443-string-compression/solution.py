from typing import List


class Solution:
    def compress(self, chars: List[str]) -> int:
        write = 0  # next position to write the compressed form
        read = 0
        n = len(chars)
        while read < n:
            ch = chars[read]
            start = read
            while read < n and chars[read] == ch:
                read += 1
            chars[write] = ch
            write += 1
            run = read - start
            if run > 1:
                for d in str(run):  # the count never outruns the reader
                    chars[write] = d
                    write += 1
        return write
