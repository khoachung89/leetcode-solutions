using System.Numerics;

public class Solution
{
    public int MakeTheIntegerZero(int num1, int num2)
    {
        for (int k = 1; k <= 60; k++)
        {
            long x = num1 - (long)k * num2; // must be a sum of exactly k powers of two
            if (x < k)
            {
                if (num2 >= 0) break; // x only shrinks from here while k grows
                continue;
            }
            if (BitOperations.PopCount((ulong)x) <= k) return k;
        }
        return -1;
    }
}
