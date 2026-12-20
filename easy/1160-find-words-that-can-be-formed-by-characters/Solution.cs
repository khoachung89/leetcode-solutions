public class Solution
{
    public int CountCharacters(string[] words, string chars)
    {
        var have = new int[26];
        foreach (char c in chars) have[c - 'a']++;
        int total = 0;
        foreach (var w in words)
        {
            var need = new int[26];
            bool ok = true;
            foreach (char c in w)
            {
                int i = c - 'a';
                if (++need[i] > have[i]) // this letter is used more often than we own it
                {
                    ok = false;
                    break;
                }
            }
            if (ok) total += w.Length;
        }
        return total;
    }
}
