public class Solution
{
    public bool MakeEqual(string[] words)
    {
        var counts = new int[26];
        foreach (string w in words)
            foreach (char ch in w)
                counts[ch - 'a']++;
        int n = words.Length;
        foreach (int c in counts)
            if (c % n != 0) return false;
        return true;
    }
}
