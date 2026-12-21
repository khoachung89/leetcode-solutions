public class Solution
{
    public long FlowerGame(int n, int m)
    {
        // Alice wins exactly when x + y is odd; that holds for half of all pairs, rounded down.
        return (long)n * m / 2;
    }
}
