public class Solution
{
    public string FindCommonResponse(IList<IList<string>> responses)
    {
        var count = new Dictionary<string, int>();
        foreach (var day in responses)
        {
            foreach (var word in new HashSet<string>(day)) // once per day
            {
                count[word] = count.GetValueOrDefault(word) + 1;
            }
        }
        string best = "";
        int bestCount = 0;
        foreach (var (word, c) in count)
        {
            if (c > bestCount || (c == bestCount && string.CompareOrdinal(word, best) < 0))
            {
                best = word;
                bestCount = c;
            }
        }
        return best;
    }
}
