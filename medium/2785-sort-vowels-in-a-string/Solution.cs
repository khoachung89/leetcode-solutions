public class Solution
{
    public string SortVowels(string s)
    {
        const string vowels = "aeiouAEIOU";
        // Collect the vowels and sort them by character code (uppercase first).
        var picked = s.Where(ch => vowels.IndexOf(ch) >= 0).ToArray();
        Array.Sort(picked);
        var chars = s.ToCharArray();
        int k = 0;
        for (int i = 0; i < chars.Length; i++)
        {
            if (vowels.IndexOf(chars[i]) >= 0) chars[i] = picked[k++];
        }
        return new string(chars);
    }
}
