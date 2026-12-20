public class Solution
{
    public int ClosestTarget(string[] words, string target, int startIndex)
    {
        int n = words.Length;
        int best = -1;
        for (int i = 0; i < n; i++)
        {
            if (words[i] == target)
            {
                int gap = Math.Abs(i - startIndex);
                int dist = Math.Min(gap, n - gap); // go straight or wrap around
                if (best == -1 || dist < best) best = dist;
            }
        }
        return best;
    }
}
