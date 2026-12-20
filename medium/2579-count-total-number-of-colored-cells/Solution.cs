public class Solution
{
    public long ColoredCells(int n)
    {
        // Minute k adds a diamond ring of 4 * (k - 1) cells: 1 + 4 * (1 + 2 + ... + (n - 1)).
        // long: for n = 10^5 the answer is about 2 * 10^10.
        return 1 + 2L * n * (n - 1);
    }
}
