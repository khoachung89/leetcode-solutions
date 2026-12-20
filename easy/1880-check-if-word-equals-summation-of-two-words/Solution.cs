public class Solution
{
    public bool IsSumEqual(string firstWord, string secondWord, string targetWord)
    {
        return Value(firstWord) + Value(secondWord) == Value(targetWord);
    }

    private static long Value(string word)
    {
        long v = 0;
        foreach (char ch in word) v = v * 10 + (ch - 'a'); // 'a' -> 0, ..., 'j' -> 9
        return v;
    }
}
