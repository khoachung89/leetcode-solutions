public class Solution
{
    private int[] boxes;
    private int n;
    // memo[l, r, k]: best score for boxes[l..r] when k extra boxes of colour
    // boxes[l] are glued to the left of l; 0 means "not computed".
    private int[,,] memo;

    public int RemoveBoxes(int[] boxes)
    {
        this.boxes = boxes;
        n = boxes.Length;
        memo = new int[n, n, n];
        return Best(0, n - 1, 0);
    }

    private int Best(int l, int r, int k)
    {
        if (l > r) return 0;
        // Absorb a run of equal boxes at the left end into k.
        while (l < r && boxes[l + 1] == boxes[l])
        {
            l++;
            k++;
        }
        if (memo[l, r, k] != 0) return memo[l, r, k];
        // Option 1: remove boxes[l] with its k glued boxes now.
        int res = (k + 1) * (k + 1) + Best(l + 1, r, 0);
        // Option 2: clear boxes[l+1..m-1] first so boxes[l] joins boxes[m].
        for (int m = l + 2; m <= r; m++)
        {
            if (boxes[m] == boxes[l] && boxes[m - 1] != boxes[m])
            {
                res = Math.Max(res, Best(l + 1, m - 1, 0) + Best(m, r, k + 1));
            }
        }
        memo[l, r, k] = res;
        return res;
    }
}
