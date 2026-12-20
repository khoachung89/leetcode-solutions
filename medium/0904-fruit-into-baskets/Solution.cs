public class Solution
{
    public int TotalFruit(int[] fruits)
    {
        var count = new Dictionary<int, int>(); // fruit type -> how many in the window
        int left = 0, best = 0;
        for (int right = 0; right < fruits.Length; right++)
        {
            int f = fruits[right];
            count[f] = count.GetValueOrDefault(f) + 1;
            while (count.Count > 2) // three types: shrink from the left
            {
                int g = fruits[left++];
                if (--count[g] == 0) count.Remove(g);
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
