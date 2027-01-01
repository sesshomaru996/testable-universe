"""Do two galaxy catalogues point the same way once our motion is removed? Numbers: Secrest et al., arXiv:2206.05624, section III."""
import json
from math import acos, cos, degrees, pi, radians, sin

def vector(size, l, b):
    l, b = radians(l), radians(b)
    return [size * cos(b) * cos(l), size * cos(b) * sin(l), size * sin(b)]

def dot(a, b): return sum(x * y for x, y in zip(a, b))

def shared_direction(u, su, v, sv):
    """chi2 of the best shared direction; the size in each catalogue stays free but may not point backwards."""
    # The best direction lies in the plane of u and v, between them: scan from one to the other.
    nu, nv = dot(u, u) ** .5, dot(v, v) ** .5
    gap = acos(max(-1, min(1, dot(u, v) / nu / nv)))
    def chi2(a):
        return sum((n * (sin(x) if x < pi / 2 else 1) / s) ** 2 for n, s, x in ((nu, su, a), (nv, sv, gap - a)))
    return min(chi2(gap * i / 20000) for i in range(20001))

if __name__ == '__main__':
    # Sizes in 1e-2; directions in galactic degrees.
    motion = (264.021, 48.253)
    radio, radio_error = vector(1.23, 196, 46), 0.25
    quasar, quasar_error = vector(1.48, 238, 31), 0.16
    # 0.41 and 0.73: what our motion alone should add to each catalogue.
    rest = [[x - m for x, m in zip(v, vector(size, *motion))] for v, size in ((radio, 0.41), (quasar, 0.73))]
    offset = degrees(acos(dot(quasar, vector(1, *motion)) / 1.48))
    print(json.dumps({'value': round(shared_direction(rest[0], radio_error, rest[1], quasar_error), 3), 'sanity': round(offset, 1)}))
