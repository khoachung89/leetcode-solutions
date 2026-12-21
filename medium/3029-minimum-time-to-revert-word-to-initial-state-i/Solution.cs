public class Solution
{
    public int MinimumTimeToInitialState(string word, int k)
    {
        int n = word.Length;
        int t = 1;
        // After t seconds the original letters word[t*k..] sit at the front, and the
        // letters appended behind them can be anything. So we only need that suffix
        // to be a prefix of word, or nothing of the original to be left.
        while (t * k < n && !word.StartsWith(word.Substring(t * k), StringComparison.Ordinal)) t++;
        return t;
    }
}
