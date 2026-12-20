public class Solution
{
    public int BoxDelivering(int[][] boxes, int portsCount, int maxBoxes, int maxWeight)
    {
        int n = boxes.Length;
        // Boxes are 1-indexed below. weight[i]: total weight of boxes 1..i.
        // change[i]: how many times the port changes between consecutive boxes in 1..i.
        var weight = new long[n + 1];
        var change = new int[n + 1];
        for (int i = 1; i <= n; i++)
        {
            weight[i] = weight[i - 1] + boxes[i - 1][1];
            change[i] = change[i - 1] + (i > 1 && boxes[i - 1][0] != boxes[i - 2][0] ? 1 : 0);
        }

        // One trip with boxes j+1..i costs 2 + change[i] - change[j+1], so
        // dp[i] = change[i] + 2 + min over allowed j of (dp[j] - change[j+1]).
        var dp = new int[n + 1];
        int G(int j) => dp[j] - change[j + 1];
        var window = new int[n + 1]; // deque of j, G increasing from head to tail
        int head = 0, tail = 0;
        for (int i = 1; i <= n; i++)
        {
            int j = i - 1;
            while (tail > head && G(window[tail - 1]) >= G(j)) tail--;
            window[tail++] = j;
            while (i - window[head] > maxBoxes || weight[i] - weight[window[head]] > maxWeight) head++;
            dp[i] = G(window[head]) + change[i] + 2;
        }
        return dp[n];
    }
}
