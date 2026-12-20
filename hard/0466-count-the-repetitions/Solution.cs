public class Solution
{
    public int GetMaxRepetitions(string s1, int n1, string s2, int n2)
    {
        // After each copy of s1, remember the position inside s2 and how many whole
        // copies of s2 were matched. The position repeats within len(s2) + 1 copies.
        var seen = new Dictionary<int, (int Used, long Count)>();
        int index = 0;
        long count = 0;
        int used = 0;
        while (used < n1)
        {
            foreach (char ch in s1)
            {
                if (ch == s2[index])
                {
                    index++;
                    if (index == s2.Length)
                    {
                        index = 0;
                        count++;
                    }
                }
            }
            used++;
            if (seen.TryGetValue(index, out var prev))
            {
                int periodUsed = used - prev.Used;
                long periodCount = count - prev.Count;
                int cycles = (n1 - used) / periodUsed;
                used += cycles * periodUsed;
                count += cycles * periodCount;
                seen.Clear(); // finish the few leftover copies one by one
            }
            else
            {
                seen[index] = (used, count);
            }
        }
        return (int)(count / n2);
    }
}
