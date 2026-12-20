public class Solution
{
    public int ClimbStairs(int n)
    {
        // prev = ways to reach step i - 2, cur = ways to reach step i - 1.
        int prev = 1, cur = 1; // step 0 and step 1
        for (int i = 2; i <= n; i++)
        {
            int next = prev + cur; // n <= 45 keeps this below 2^31
            prev = cur;
            cur = next;
        }
        return cur;
    }
}
