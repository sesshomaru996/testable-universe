"""Gravitational waves against light, GW170817 and GRB 170817A (arXiv:1710.05834).
Redoes the paper's arithmetic from its delay and distance."""
import json

DELAY = 1.74                   # seconds, gamma rays after gravitational waves
MAX_EMISSION_LAG = 10.0        # seconds, the paper's assumption for the other bound
TRAVEL = 26 * 3.0856775814913673e22 / 299792458   # seconds, 26 Mpc, the paper's conservative distance

high = DELAY / TRAVEL                       # (v_gw - c) / c, if both left together
low = (DELAY - MAX_EMISSION_LAG) / TRAVEL   # if light left 10 s after the waves
# value: 1 when the interval no longer holds zero. sanity: the upper bound in 10^-16.
print(json.dumps({'value': int(low > 0 or high < 0), 'sanity': round(high * 1e16, 2)}))
