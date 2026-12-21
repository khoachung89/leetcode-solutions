public class Solution
{
    public int NumberOfChild(int n, int k)
    {
        int period = 2 * (n - 1); // one trip to the end and back
        int r = k % period;
        return r < n ? r : period - r;
    }
}
