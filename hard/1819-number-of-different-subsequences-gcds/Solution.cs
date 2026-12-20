public class Solution
{
    public int CountDifferentSubsequenceGCDs(int[] nums)
    {
        int mx = nums.Max();
        var present = new bool[mx + 1];
        foreach (int x in nums) present[x] = true;
        int count = 0;
        for (int g = 1; g <= mx; g++)
        {
            // g is achievable iff the gcd of all present multiples of g equals g.
            int cur = 0;
            for (int m = g; m <= mx; m += g)
            {
                if (present[m])
                {
                    cur = Gcd(cur, m);
                    if (cur == g)
                    {
                        count++;
                        break;
                    }
                }
            }
        }
        return count;
    }

    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
