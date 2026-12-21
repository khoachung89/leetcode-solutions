public class Solution
{
    public int MaxPalindromesAfterOperations(string[] words)
    {
        var counts = new int[26];
        foreach (var w in words) foreach (var ch in w) counts[ch - 'a']++;
        int pairs = 0; // mirrored pairs available
        foreach (var c in counts) pairs += c / 2;
        var lengths = words.Select(w => w.Length).OrderBy(x => x).ToArray();
        int made = 0;
        foreach (var len in lengths)
        {
            int need = len / 2; // the middle of an odd word can be any leftover letter
            if (need > pairs) break;
            pairs -= need;
            made++;
        }
        return made;
    }
}
