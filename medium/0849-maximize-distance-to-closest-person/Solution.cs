public class Solution
{
    public int MaxDistToClosest(int[] seats)
    {
        int n = seats.Length;
        int prev = -1; // index of the last occupied seat seen
        int best = 0;
        for (int i = 0; i < n; i++)
        {
            if (seats[i] == 1)
            {
                if (prev == -1) best = i; // empty run at the left wall: sit at seat 0
                else best = Math.Max(best, (i - prev) / 2); // sit in the middle of the gap
                prev = i;
            }
        }
        return Math.Max(best, n - 1 - prev); // empty run at the right wall
    }
}
