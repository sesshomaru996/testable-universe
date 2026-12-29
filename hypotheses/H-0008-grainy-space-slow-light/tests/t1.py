"""Compare the Planck-scale claim with LHAASO's published limit for GRB 221009A.
Reads the paper's number; it does not reanalyse any photon."""
import json

ETA_UPPER = 0.12          # Table I, maximum likelihood: 95% upper limit on eta_1 = E_Pl / E_QG,1 (higher energy slower)
PLANCK_GEV = 1.220890e19  # CODATA 2018 Planck mass energy

# value: the lower limit on E_QG,1 in Planck energies. sanity: the same limit in 10^20 GeV, which the paper prints as 1.0.
print(json.dumps({'value': round(1 / ETA_UPPER, 2), 'sanity': round(PLANCK_GEV / ETA_UPPER / 1e20, 3)}))
