public class Solution
{
    public int MinCost(int n)
    {
        // Every split a * b separates a * b pairs of units; each pair is separated once.
        return n * (n - 1) / 2;
    }
}
