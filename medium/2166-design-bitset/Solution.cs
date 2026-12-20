using System.Text;

public class Bitset
{
    private readonly bool[] bits; // stored bits; the real bit is bits[i] ^ flipped
    private bool flipped;
    private int ones; // number of real ones

    public Bitset(int size)
    {
        bits = new bool[size];
    }

    public void Fix(int idx)
    {
        if (!(bits[idx] ^ flipped))
        {
            bits[idx] = !bits[idx];
            ones++;
        }
    }

    public void Unfix(int idx)
    {
        if (bits[idx] ^ flipped)
        {
            bits[idx] = !bits[idx];
            ones--;
        }
    }

    public void Flip()
    {
        flipped = !flipped;
        ones = bits.Length - ones;
    }

    public bool All() => ones == bits.Length;

    public bool One() => ones > 0;

    public int Count() => ones;

    public override string ToString()
    {
        var sb = new StringBuilder(bits.Length);
        foreach (bool b in bits) sb.Append(b ^ flipped ? '1' : '0');
        return sb.ToString();
    }
}
