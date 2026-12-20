public class Solution
{
    public int MinOperations(int[] nums, int[] numsDivide)
    {
        int g = 0;
        foreach (int x in numsDivide) g = Gcd(g, x);
        // the smallest kept element must divide g; pick the smallest such value
        int best = int.MaxValue;
        foreach (int x in nums) if (g % x == 0 && x < best) best = x;
        if (best == int.MaxValue) return -1;
        int count = 0;
        foreach (int x in nums) if (x < best) count++;
        return count;
    }

    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
