public class Solution
{
    public string[] Spellchecker(string[] wordlist, string[] queries)
    {
        var exact = new HashSet<string>(wordlist);
        var byLower = new Dictionary<string, string>(); // lowercase form -> first word with that form
        var byShape = new Dictionary<string, string>(); // lowercase, vowels masked -> first word
        foreach (var word in wordlist)
        {
            string low = word.ToLowerInvariant();
            byLower.TryAdd(low, word);
            byShape.TryAdd(Devowel(low), word);
        }

        var answer = new string[queries.Length];
        for (int i = 0; i < queries.Length; i++)
        {
            string q = queries[i];
            if (exact.Contains(q)) { answer[i] = q; continue; }
            string low = q.ToLowerInvariant();
            if (byLower.TryGetValue(low, out var w)) answer[i] = w;
            else answer[i] = byShape.TryGetValue(Devowel(low), out var v) ? v : "";
        }
        return answer;
    }

    // Any vowel may stand for any other, so blank them all out.
    private static string Devowel(string word)
    {
        var chars = word.ToCharArray();
        for (int i = 0; i < chars.Length; i++)
            if ("aeiou".IndexOf(chars[i]) >= 0) chars[i] = '*';
        return new string(chars);
    }
}
