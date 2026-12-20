public class Solution
{
    public int SubarrayGCD(int[] nums, int k)
    {
        int count = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            int g = 0;
            for (int j = i; j < nums.Length; j++)
            {
                g = Gcd(g, nums[j]);
                if (g % k != 0) break; // the gcd only shrinks: k can no longer divide it
                if (g == k) count++;
            }
        }
        return count;
    }

    private static int Gcd(int a, int b)
    {
        while (b != 0)
        {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
}
