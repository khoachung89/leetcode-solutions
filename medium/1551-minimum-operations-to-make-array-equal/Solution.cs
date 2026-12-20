public class Solution
{
    public int MinOperations(int n)
    {
        // Sum of distances from the mean n for the values below it: n^2 / 4, rounded down
        return n * n / 4;
    }
}
