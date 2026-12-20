public class Solution
{
    public long CountVowels(string word)
    {
        int n = word.Length;
        long total = 0;
        for (int i = 0; i < n; i++)
        {
            char ch = word[i];
            if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u')
            {
                // substrings that contain index i: (i + 1) choices of start, (n - i) choices of end
                total += (long)(i + 1) * (n - i);
            }
        }
        return total;
    }
}
