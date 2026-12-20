public class DataStream
{
    private readonly int value;
    private readonly int k;
    private int run; // length of the current streak of values equal to `value`

    public DataStream(int value, int k)
    {
        this.value = value;
        this.k = k;
    }

    public bool Consec(int num)
    {
        run = num == value ? run + 1 : 0;
        return run >= k;
    }
}
