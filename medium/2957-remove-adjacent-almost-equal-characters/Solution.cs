public class Solution
{
    public int RemoveAlmostEqualCharacters(string word)
    {
        int changes = 0, i = 1;
        while (i < word.Length)
        {
            if (Math.Abs(word[i] - word[i - 1]) <= 1)
            {
                // Change word[i]; the pair (i, i + 1) is fixed by the same change.
                changes++;
                i += 2;
            }
            else
            {
                i++;
            }
        }
        return changes;
    }
}
