public class Solution
{
    public int[] DivisibilityArray(string word, int m)
    {
        long rem = 0; // rem * 10 can exceed int range
        var answer = new int[word.Length];
        for (int i = 0; i < word.Length; i++)
        {
            rem = (rem * 10 + (word[i] - '0')) % m;
            answer[i] = rem == 0 ? 1 : 0;
        }
        return answer;
    }
}
