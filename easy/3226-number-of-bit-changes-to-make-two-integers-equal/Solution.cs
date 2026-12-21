public class Solution
{
    public int MinChanges(int n, int k)
    {
        // only 1 -> 0 changes are allowed, so k's ones must already be in n
        if ((n & k) != k) return -1;
        return System.Numerics.BitOperations.PopCount((uint)(n ^ k));
    }
}
