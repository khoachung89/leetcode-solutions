public class Solution
{
    public IList<long> MaximumEvenSplit(long finalSum)
    {
        var parts = new List<long>();
        if (finalSum % 2 != 0) return parts;
        long next = 2;
        // take 2, 4, 6, ... while the rest can still hold the next one
        while (finalSum >= next)
        {
            parts.Add(next);
            finalSum -= next;
            next += 2;
        }
        // the leftover is smaller than next; adding it to the largest part keeps parts distinct
        parts[parts.Count - 1] += finalSum;
        return parts;
    }
}
