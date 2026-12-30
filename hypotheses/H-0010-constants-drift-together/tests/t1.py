"""Fixed drift ratio against the atomic clock limits of Lange et al. (arXiv:2010.06620)."""
import json

R = 38                        # claimed mu drift divided by alpha drift
ALPHA, SIGMA_ALPHA = 1.0, 1.1 # drift per year, in 1e-18
MU, SIGMA_MU = -8.0, 36.0

# chi2 of the line mu = R * alpha, minus the free fit (which is 0: two numbers, two unknowns).
# The two measurements are treated as independent.
dchi2 = (MU - R * ALPHA) ** 2 / (SIGMA_MU ** 2 + (R * SIGMA_ALPHA) ** 2)
print(json.dumps({'value': round(dchi2, 3), 'sanity': ALPHA}))
