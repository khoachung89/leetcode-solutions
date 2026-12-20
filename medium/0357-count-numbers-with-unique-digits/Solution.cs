public class Solution
{
    public int CountNumbersWithUniqueDigits(int n)
    {
        int total = 1; // the number 0
        int count = 9; // 1-digit numbers 1..9
        for (int length = 1; length <= n; length++)
        {
            total += count;
            // The next digit can be any of the 10 - length digits not used yet.
            count *= 10 - length;
        }
        return total;
    }
}
