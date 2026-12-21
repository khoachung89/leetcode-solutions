public class Solution
{
    public int PossibleStringCount(string word)
    {
        // Either nothing was over-typed, or one extra press sits at some position
        // that repeats the letter before it.
        int count = 1;
        for (int i = 1; i < word.Length; i++)
            if (word[i] == word[i - 1]) count++;
        return count;
    }
}
