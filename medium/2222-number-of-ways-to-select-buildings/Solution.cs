public class Solution
{
    public long NumberOfWays(string s)
    {
        long zeros = 0, ones = 0;       // single buildings seen so far
        long zeroOne = 0, oneZero = 0;  // pairs "01" and "10" seen so far
        long ways = 0;
        foreach (char c in s)
        {
            if (c == '0')
            {
                ways += zeroOne;        // "01" + this "0" -> "010"
                oneZero += ones;
                zeros++;
            }
            else
            {
                ways += oneZero;        // "10" + this "1" -> "101"
                zeroOne += zeros;
                ones++;
            }
        }
        return ways;
    }
}
