public class FrequencyTracker
{
    private readonly Dictionary<int, int> count = new(); // number -> how many times it is stored
    private readonly Dictionary<int, int> freq = new();  // frequency f -> how many numbers are stored exactly f times

    private void Move(int number, int delta)
    {
        count.TryGetValue(number, out int old);
        int now = old + delta;
        if (old > 0) freq[old]--;
        if (now > 0) freq[now] = freq.GetValueOrDefault(now) + 1;
        count[number] = now;
    }

    public void Add(int number) => Move(number, 1);

    public void DeleteOne(int number)
    {
        if (count.GetValueOrDefault(number) > 0) Move(number, -1);
    }

    public bool HasFrequency(int frequency) => freq.GetValueOrDefault(frequency) > 0;
}
