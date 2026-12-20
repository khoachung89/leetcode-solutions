# The rand7() API is already defined for you (the test harness provides it as a module global):
# def rand7() -> int:
#     a uniform random integer in 1..7


class Solution:
    def rand10(self) -> int:
        while True:
            # Two rolls index a 7 x 7 table: 1..49, all equally likely.
            a = (rand7() - 1) * 7 + rand7()  # noqa: F821
            if a <= 40:  # keep the 40 values that split evenly into 10 groups of 4
                return 1 + (a - 1) % 10
            # Rejected 41..49 is itself uniform over 9 values: reuse it with one more roll (1..63).
            a = (a - 41) * 7 + rand7()  # noqa: F821
            if a <= 60:
                return 1 + (a - 1) % 10
            # Rejected 61..63 is uniform over 3 values: one more roll gives 1..21.
            a = (a - 61) * 7 + rand7()  # noqa: F821
            if a <= 20:
                return 1 + (a - 1) % 10
            # Only 21 is left over: start again.
