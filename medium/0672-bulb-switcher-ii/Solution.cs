public class Solution
{
    public int FlipLights(int n, int presses)
    {
        // The pattern of all four buttons repeats every 6 bulbs, so the first 6 decide everything.
        int m = Math.Min(n, 6);
        var masks = new int[4]; // which of the first m bulbs each button flips (bit i = bulb i + 1)
        for (int i = 0; i < m; i++)
        {
            int label = i + 1;
            masks[0] |= 1 << i;
            if (label % 2 == 0) masks[1] |= 1 << i;
            if (label % 2 == 1) masks[2] |= 1 << i;
            if (label % 3 == 1) masks[3] |= 1 << i;
        }
        var states = new HashSet<int>();
        // Pressing a button twice cancels out, so only the parity of each button matters.
        for (int choice = 0; choice < 16; choice++)
        {
            int used = 0;
            for (int b = 0; b < 4; b++) used += (choice >> b) & 1;
            // 'used' presses are needed; the rest must pair up (same button twice) to cancel.
            if (used > presses || (presses - used) % 2 == 1) continue;
            int state = 0;
            for (int b = 0; b < 4; b++) if (((choice >> b) & 1) == 1) state ^= masks[b];
            states.Add(state);
        }
        return states.Count;
    }
}
