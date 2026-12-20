public class Solution
{
    public long[] KthPalindrome(int[] queries, int intLength)
    {
        int half = (intLength + 1) / 2;   // digits that determine the palindrome
        long start = 1;
        for (int i = 1; i < half; i++) start *= 10; // smallest half without a leading zero
        long count = 9 * start;           // how many halves exist
        var result = new long[queries.Length];
        for (int i = 0; i < queries.Length; i++)
        {
            if (queries[i] > count) { result[i] = -1; continue; }
            long left = start + queries[i] - 1;
            long value = left;
            long mirror = intLength % 2 == 1 ? left / 10 : left; // skip the middle digit when odd
            while (mirror > 0)
            {
                value = value * 10 + mirror % 10;
                mirror /= 10;
            }
            result[i] = value;
        }
        return result;
    }
}
