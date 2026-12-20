public class Solution
{
    public int MinimumPartition(string s, int k)
    {
        int parts = 1;
        long cur = 0; // cur <= k <= 10^9, so cur * 10 + d needs 64 bits
        foreach (char ch in s)
        {
            int d = ch - '0';
            if (d > k) return -1; // a single digit is already too big
            if (cur * 10 + d > k)
            {
                parts++; // close the current piece and start a new one
                cur = d;
            }
            else
            {
                cur = cur * 10 + d;
            }
        }
        return parts;
    }
}
