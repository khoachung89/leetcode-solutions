public class Solution
{
    public int CountWords(string[] words1, string[] words2)
    {
        var c1 = new Dictionary<string, int>();
        var c2 = new Dictionary<string, int>();
        foreach (var w in words1) c1[w] = c1.GetValueOrDefault(w) + 1;
        foreach (var w in words2) c2[w] = c2.GetValueOrDefault(w) + 1;
        int result = 0;
        foreach (var (w, cnt) in c1)
            if (cnt == 1 && c2.GetValueOrDefault(w) == 1) result++;
        return result;
    }
}
