public class Solution
{
    public long MaximumValue(int n, int s, int m)
    {
        if (n == 1) return s;
        // Start upwards and alternate +m, -1, +m, -1, ...: the top comes right after the last +m.
        long ups = n / 2; // ceil((n - 1) / 2) rising moves among the n - 1 moves
        return s + ups * m - (ups - 1);
    }
}
