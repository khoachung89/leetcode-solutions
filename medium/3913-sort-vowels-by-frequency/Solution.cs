using System.Text;

public class Solution
{
    public string SortVowels(string s)
    {
        const string vowels = "aeiou";
        var freq = new int[5];
        var first = new int[5];
        for (int v = 0; v < 5; v++) first[v] = int.MaxValue;
        for (int i = 0; i < s.Length; i++)
        {
            int v = vowels.IndexOf(s[i]);
            if (v < 0) continue;
            freq[v]++;
            if (first[v] == int.MaxValue) first[v] = i;
        }
        var order = Enumerable.Range(0, 5)
            .Where(v => freq[v] > 0)
            .OrderByDescending(v => freq[v])
            .ThenBy(v => first[v])
            .ToList();
        // The vowel slots are refilled with each vowel repeated freq times, in order.
        var fill = new StringBuilder();
        foreach (int v in order) fill.Append(vowels[v], freq[v]);
        var result = s.ToCharArray();
        int j = 0;
        for (int i = 0; i < result.Length; i++)
        {
            if (vowels.IndexOf(result[i]) >= 0) result[i] = fill[j++];
        }
        return new string(result);
    }
}
