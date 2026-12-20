public class Solution
{
    public IList<string> LetterCasePermutation(string s)
    {
        // Build the strings prefix by prefix: a digit extends every prefix one way,
        // a letter extends every prefix two ways (lower and upper case).
        var results = new List<string> { "" };
        foreach (char ch in s)
        {
            var next = new List<string>(results.Count * 2);
            foreach (string p in results)
            {
                if (char.IsLetter(ch))
                {
                    next.Add(p + char.ToLowerInvariant(ch));
                    next.Add(p + char.ToUpperInvariant(ch));
                }
                else
                {
                    next.Add(p + ch);
                }
            }
            results = next;
        }
        return results;
    }
}
