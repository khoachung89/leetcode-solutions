public class Solution
{
    public int AddMinimum(string word)
    {
        // A new "abc" block must start whenever the letters stop strictly increasing.
        int blocks = 1;
        for (int i = 1; i < word.Length; i++) if (word[i] <= word[i - 1]) blocks++;
        return 3 * blocks - word.Length;
    }
}
