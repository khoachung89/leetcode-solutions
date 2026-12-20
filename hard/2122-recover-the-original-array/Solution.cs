public class Solution
{
    public int[] RecoverArray(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        var tried = new HashSet<int>();
        // the smallest value is always some arr[i] - k, so its partner a[0] + 2k is one of the others
        for (int i = 1; i < n; i++)
        {
            int d = a[i] - a[0]; // candidate 2k
            if (d == 0 || d % 2 != 0 || !tried.Add(d)) continue;
            var used = new bool[n];
            var arr = new int[n / 2];
            int count = 0, j = 0;
            bool ok = true;
            for (int lo = 0; lo < n; lo++)
            {
                if (used[lo]) continue;
                // the smallest unused value must be a low; find its high lo + d (j only moves forward)
                j = Math.Max(j, lo + 1);
                while (j < n && (used[j] || a[j] - a[lo] < d)) j++;
                if (j == n || a[j] - a[lo] != d)
                {
                    ok = false;
                    break;
                }
                used[j] = true;
                arr[count++] = a[lo] + d / 2;
                j++;
            }
            if (ok) return arr;
        }
        return new int[0];
    }
}
