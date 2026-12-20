public class Solution
{
    public int IntersectionSizeTwo(int[][] intervals)
    {
        // By right end ascending; for equal ends the narrower (larger start) first.
        var sorted = intervals.OrderBy(iv => iv[1]).ThenByDescending(iv => iv[0]).ToArray();
        int count = 0, a = -1, b = -1; // the two largest chosen points, a < b
        foreach (var iv in sorted)
        {
            int s = iv[0], e = iv[1];
            if (s > b)
            {
                count += 2; // none inside: take the two rightmost points
                a = e - 1;
                b = e;
            }
            else if (s > a)
            {
                count += 1; // only b inside: take e
                a = b;
                b = e;
            }
        }
        return count;
    }
}
