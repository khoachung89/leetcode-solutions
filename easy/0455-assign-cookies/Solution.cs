public class Solution
{
    public int FindContentChildren(int[] g, int[] s)
    {
        Array.Sort(g);
        Array.Sort(s);
        int child = 0;
        // Hand out cookies from smallest to largest; each cookie goes to the least greedy child left
        // if it is big enough, otherwise it is too small for every remaining child and is skipped.
        foreach (int size in s)
        {
            if (child < g.Length && size >= g[child]) child++;
        }
        return child;
    }
}
