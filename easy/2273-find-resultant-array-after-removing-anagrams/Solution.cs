public class Solution
{
    public IList<string> RemoveAnagrams(string[] words)
    {
        var result = new List<string>();
        string prevKey = null;
        foreach (string w in words)
        {
            var letters = w.ToCharArray();
            Array.Sort(letters); // anagrams share the same sorted letters
            string key = new string(letters);
            // A word is removed exactly when it is an anagram of the last kept word.
            if (key != prevKey)
            {
                result.Add(w);
                prevKey = key;
            }
        }
        return result;
    }
}
