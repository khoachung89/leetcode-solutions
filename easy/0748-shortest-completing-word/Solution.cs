public class Solution
{
    public string ShortestCompletingWord(string licensePlate, string[] words)
    {
        var need = new int[26];
        foreach (char ch in licensePlate.ToLowerInvariant())
        {
            if (ch >= 'a' && ch <= 'z') need[ch - 'a']++;
        }
        string ans = null;
        foreach (string w in words)
        {
            if (ans != null && w.Length >= ans.Length) continue;
            var have = new int[26];
            foreach (char ch in w) have[ch - 'a']++;
            bool ok = true;
            for (int i = 0; i < 26 && ok; i++) ok = have[i] >= need[i];
            if (ok) ans = w;
        }
        return ans;
    }
}
