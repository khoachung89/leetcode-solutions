public class Solution
{
    public int MinimumOperationsToMakeKPeriodic(string word, int k)
    {
        var count = new Dictionary<string, int>();
        int best = 0;
        for (int i = 0; i < word.Length; i += k)
        {
            string block = word.Substring(i, k);
            count.TryGetValue(block, out int c);
            count[block] = ++c;
            if (c > best) best = c;
        }
        return word.Length / k - best;
    }
}
