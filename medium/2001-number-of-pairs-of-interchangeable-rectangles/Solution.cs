public class Solution
{
    public long InterchangeableRectangles(int[][] rectangles)
    {
        var seen = new Dictionary<long, long>(); // reduced ratio key -> count so far
        long pairs = 0;
        foreach (var r in rectangles)
        {
            int g = Gcd(r[0], r[1]);
            long key = (long)(r[0] / g) * 200001 + r[1] / g;
            seen.TryGetValue(key, out long c);
            pairs += c;
            seen[key] = c + 1;
        }
        return pairs;
    }

    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
