public class Solution
{
    public int WordCount(string[] startWords, string[] targetWords)
    {
        var startMasks = new HashSet<int>();
        foreach (var w in startWords) startMasks.Add(Mask(w));
        int count = 0;
        foreach (var w in targetWords)
        {
            int m = Mask(w);
            foreach (char ch in w)
            {
                if (startMasks.Contains(m ^ (1 << (ch - 'a'))))
                {
                    count++;
                    break;
                }
            }
        }
        return count;
    }

    private static int Mask(string word)
    {
        int m = 0;
        foreach (char ch in word) m |= 1 << (ch - 'a');
        return m;
    }
}
