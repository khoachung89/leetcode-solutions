public class Solution
{
    public int SimilarPairs(string[] words)
    {
        var count = new Dictionary<int, int>(); // letter-set mask -> words seen so far
        int pairs = 0;
        foreach (string w in words)
        {
            int mask = 0;
            foreach (char ch in w) mask |= 1 << (ch - 'a');
            count.TryGetValue(mask, out int c);
            pairs += c;
            count[mask] = c + 1;
        }
        return pairs;
    }
}
