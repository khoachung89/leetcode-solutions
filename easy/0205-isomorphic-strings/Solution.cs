public class Solution
{
    public bool IsIsomorphic(string s, string t)
    {
        var sToT = new Dictionary<char, char>();
        var tToS = new Dictionary<char, char>();
        for (int i = 0; i < s.Length; i++)
        {
            char a = s[i], b = t[i];
            // The mapping must be consistent in both directions (a function and one-to-one).
            if (!sToT.TryAdd(a, b) && sToT[a] != b) return false;
            if (!tToS.TryAdd(b, a) && tToS[b] != a) return false;
        }
        return true;
    }
}
