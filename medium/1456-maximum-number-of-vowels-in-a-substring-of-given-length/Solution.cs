public class Solution
{
    public int MaxVowels(string s, int k)
    {
        static bool IsVowel(char c) => c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
        int count = 0;
        for (int i = 0; i < k; i++) if (IsVowel(s[i])) count++; // first window
        int best = count;
        for (int i = k; i < s.Length; i++)
        {
            // Slide: s[i] enters, s[i - k] leaves.
            if (IsVowel(s[i])) count++;
            if (IsVowel(s[i - k])) count--;
            if (count > best) best = count;
        }
        return best;
    }
}
