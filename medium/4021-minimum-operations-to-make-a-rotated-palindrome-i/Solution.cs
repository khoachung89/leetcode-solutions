public class Solution
{
    public int MinOperations(string s)
    {
        int n = s.Length;
        int best = int.MaxValue;
        for (int r = 0; r < n; r++)
        {
            // r left rotations: the string starts at index r.
            int cost = r;
            if (cost >= best) break;
            for (int i = 0; i < n / 2 && cost < best; i++)
            {
                int a = s[(r + i) % n] - 'a', b = s[(r + n - 1 - i) % n] - 'a';
                // Cheapest way to make two letters equal: raise the smaller one in cyclic order.
                cost += Math.Min((a - b + 26) % 26, (b - a + 26) % 26);
            }
            best = Math.Min(best, cost);
        }
        return best;
    }
}
