public class Solution
{
    public int MinPartitions(string n)
    {
        int best = 0;
        foreach (char ch in n)
        {
            int d = ch - '0';
            if (d > best) best = d;
            if (best == 9) break;
        }
        return best;
    }
}
