public class Solution
{
    public bool ArrayStringsAreEqual(string[] word1, string[] word2)
    {
        // Walk both concatenations character by character without building them.
        int i = 0, a = 0; // word index and char index in word1
        int j = 0, b = 0; // word index and char index in word2
        while (i < word1.Length && j < word2.Length)
        {
            if (word1[i][a] != word2[j][b]) return false;
            if (++a == word1[i].Length) { i++; a = 0; }
            if (++b == word2[j].Length) { j++; b = 0; }
        }
        return i == word1.Length && j == word2.Length;
    }
}
