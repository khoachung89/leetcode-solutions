class Solution:
    def reachingPoints(self, sx: int, sy: int, tx: int, ty: int) -> bool:
        # Walk backwards: the larger coordinate of (tx, ty) must have been made by adding
        # the smaller one, so the parent is unique. Many identical steps in a row are one
        # modulo, as in Euclid's algorithm.
        while tx >= sx and ty >= sy:
            if tx == sx and ty == sy:
                return True
            if tx > ty:
                if ty > sy:
                    tx %= ty
                else:  # ty is fixed at sy from now on; tx must shrink to sx in steps of ty
                    return (tx - sx) % ty == 0
            elif ty > tx:
                if tx > sx:
                    ty %= tx
                else:
                    return (ty - sy) % tx == 0
            else:
                return False  # tx == ty has no parent with positive coordinates
        return False
