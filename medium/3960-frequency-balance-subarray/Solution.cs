public class Solution
{
    public int GetLength(int[] nums)
    {
        var ids = new Dictionary<int, int>();
        int n = nums.Length;
        var a = new int[n];
        for (int i = 0; i < n; i++)
        {
            if (!ids.TryGetValue(nums[i], out int id)) { id = ids.Count; ids[nums[i]] = id; }
            a[i] = id;
        }
        int m = ids.Count, best = 0;
        for (int i = 0; i < n; i++)
        {
            var count = new int[m];      // value -> occurrences in nums[i..j]
            var freqOf = new int[n + 2]; // occurrences -> number of values
            int distinct = 0, top = 0;
            for (int j = i; j < n; j++)
            {
                int c = count[a[j]];
                if (c == 0) distinct++;
                else freqOf[c]--;
                count[a[j]] = c + 1;
                freqOf[c + 1]++;
                top = Math.Max(top, c + 1);
                bool ok = distinct == 1 ||
                    (top % 2 == 0 && freqOf[top] > 0 && freqOf[top / 2] > 0 &&
                     freqOf[top] + freqOf[top / 2] == distinct);
                if (ok) best = Math.Max(best, j - i + 1);
            }
        }
        return best;
    }
}
