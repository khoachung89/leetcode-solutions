public class Solution
{
    public int[] ConcatenatedDivisibility(int[] nums, int k)
    {
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        int n = sorted.Length, full = (1 << n) - 1;
        var shift = new int[n]; // 10^digits mod k
        var rem = new int[n];
        for (int i = 0; i < n; i++)
        {
            int s = 1 % k;
            for (int d = sorted[i].ToString().Length; d > 0; d--) s = s * 10 % k;
            shift[i] = s;
            rem[i] = sorted[i] % k;
        }

        // good[mask * k + r]: the unused numbers can be appended to a prefix with
        // remainder r so that the whole concatenation is divisible by k
        var good = new bool[(full + 1) * k];
        good[full * k] = true;
        for (int mask = full - 1; mask >= 0; mask--)
        {
            for (int r = 0; r < k; r++)
            {
                for (int i = 0; i < n; i++)
                {
                    if (((mask >> i) & 1) == 1) continue;
                    if (good[(mask | (1 << i)) * k + (r * shift[i] + rem[i]) % k])
                    {
                        good[mask * k + r] = true;
                        break;
                    }
                }
            }
        }

        if (!good[0]) return Array.Empty<int>();
        // build the answer greedily, smallest usable number first
        var answer = new List<int>();
        int used = 0, cur = 0;
        for (int step = 0; step < n; step++)
        {
            for (int i = 0; i < n; i++)
            {
                if (((used >> i) & 1) == 1) continue;
                int nr = (cur * shift[i] + rem[i]) % k;
                if (good[(used | (1 << i)) * k + nr])
                {
                    answer.Add(sorted[i]);
                    used |= 1 << i;
                    cur = nr;
                    break;
                }
            }
        }
        return answer.ToArray();
    }
}
