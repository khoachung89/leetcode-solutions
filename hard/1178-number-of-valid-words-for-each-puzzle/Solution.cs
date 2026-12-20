using System.Numerics;

public class Solution
{
    public IList<int> FindNumOfValidWords(string[] words, string[] puzzles)
    {
        // Only the set of letters of a word matters; more than 7 letters never fits.
        var count = new Dictionary<int, int>();
        foreach (var w in words)
        {
            int m = MaskOf(w, 0);
            if (BitOperations.PopCount((uint)m) <= 7) count[m] = count.GetValueOrDefault(m) + 1;
        }

        var res = new List<int>(puzzles.Length);
        foreach (var p in puzzles)
        {
            int first = 1 << (p[0] - 'a');
            int rest = MaskOf(p, 1) & ~first;
            // Every subset of the other letters (at most 64), always with the first letter.
            int total = 0;
            for (int sub = rest; ; sub = (sub - 1) & rest)
            {
                total += count.GetValueOrDefault(sub | first);
                if (sub == 0) break;
            }
            res.Add(total);
        }
        return res;
    }

    private static int MaskOf(string s, int from)
    {
        int m = 0;
        for (int i = from; i < s.Length; i++) m |= 1 << (s[i] - 'a');
        return m;
    }
}
