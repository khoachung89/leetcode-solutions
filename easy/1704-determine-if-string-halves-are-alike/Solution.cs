public class Solution
{
    public bool HalvesAreAlike(string s)
    {
        const string vowels = "aeiouAEIOU";
        int half = s.Length / 2;
        int balance = 0; // +1 for a vowel in the first half, -1 in the second
        for (int i = 0; i < s.Length; i++)
        {
            if (vowels.IndexOf(s[i]) >= 0) balance += i < half ? 1 : -1;
        }
        return balance == 0;
    }
}
