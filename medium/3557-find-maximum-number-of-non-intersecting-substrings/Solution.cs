public class Solution
{
    public int MaxSubstrings(string word)
    {
        var first = new int[26]; // letter -> first index since the last chosen substring, or -1
        Array.Fill(first, -1);
        int count = 0;
        for (int i = 0; i < word.Length; i++)
        {
            int ch = word[i] - 'a';
            if (first[ch] < 0) first[ch] = i;
            else if (i - first[ch] + 1 >= 4)
            {
                // Earliest possible end of a valid piece: take it and start afresh.
                count++;
                Array.Fill(first, -1);
            }
        }
        return count;
    }
}
