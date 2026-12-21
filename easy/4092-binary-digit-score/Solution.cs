using System.Numerics;

public class Solution
{
    public int CalculateScore(int a, int b)
    {
        int s1 = BitOperations.PopCount((uint)a);
        int s2 = BitOperations.PopCount((uint)b);
        return s1 >= s2 ? s1 * s2 : s2 / s1;
    }
}
