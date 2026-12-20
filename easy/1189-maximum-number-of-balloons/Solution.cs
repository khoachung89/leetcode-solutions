public class Solution
{
    public int MaxNumberOfBalloons(string text)
    {
        var have = new int[26];
        foreach (char ch in text) have[ch - 'a']++;
        var need = new Dictionary<char, int> { ['b'] = 1, ['a'] = 1, ['l'] = 2, ['o'] = 2, ['n'] = 1 };
        int best = int.MaxValue;
        foreach (var (ch, k) in need) best = Math.Min(best, have[ch - 'a'] / k);
        return best;
    }
}
