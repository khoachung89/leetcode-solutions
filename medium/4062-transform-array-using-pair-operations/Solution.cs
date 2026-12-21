public class Solution
{
    public bool CanTransform(int[] source, int[] target)
    {
        // The total is invariant under the operation, and any array with the same total is reachable.
        long a = 0, b = 0;
        foreach (int x in source) a += x;
        foreach (int x in target) b += x;
        return a == b;
    }
}
