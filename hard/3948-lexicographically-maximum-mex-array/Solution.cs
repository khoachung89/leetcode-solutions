public class Solution
{
    public int[] MaximumMEX(int[] nums)
    {
        int n = nums.Length;
        int limit = n + 1; // a MEX never exceeds n, so larger values never matter
        // suf[i]: MEX of nums[i..] (it only grows as the suffix gets longer)
        var present = new bool[limit + 1];
        var suf = new int[n];
        int mex = 0;
        for (int i = n - 1; i >= 0; i--)
        {
            if (nums[i] <= limit) present[nums[i]] = true;
            while (present[mex]) mex++;
            suf[i] = mex;
        }
        var res = new List<int>();
        var stamp = new int[limit + 1]; // stamp[v] == chunk start + 1 -> v already seen
        int pos = 0;
        while (pos < n)
        {
            int target = suf[pos]; // the best first value: MEX of everything that is left
            if (target == 0) // no 0 left: make as many chunks (zeros) as possible
            {
                res.Add(0);
                pos++;
                continue;
            }
            int mark = pos + 1, need = target;
            while (need > 0) // shortest prefix that already contains 0..target-1
            {
                int v = nums[pos];
                if (v < target && stamp[v] != mark)
                {
                    stamp[v] = mark;
                    need--;
                }
                pos++;
            }
            res.Add(target);
        }
        return res.ToArray();
    }
}
