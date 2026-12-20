public class Solution
{
    public int VowelStrings(string[] words, int left, int right)
    {
        const string vowels = "aeiou";
        int count = 0;
        for (int i = left; i <= right; i++)
        {
            string w = words[i];
            if (vowels.IndexOf(w[0]) >= 0 && vowels.IndexOf(w[w.Length - 1]) >= 0) count++;
        }
        return count;
    }
}
