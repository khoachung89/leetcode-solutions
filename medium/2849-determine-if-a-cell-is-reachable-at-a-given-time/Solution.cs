public class Solution
{
    public bool IsReachableAtTime(int sx, int sy, int fx, int fy, int t)
    {
        // With diagonal moves the shortest walk takes the Chebyshev distance.
        int d = Math.Max(Math.Abs(fx - sx), Math.Abs(fy - sy));
        // we must move every second; after exactly 1 second we cannot be back
        if (d == 0) return t != 1;
        return t >= d;
    }
}
