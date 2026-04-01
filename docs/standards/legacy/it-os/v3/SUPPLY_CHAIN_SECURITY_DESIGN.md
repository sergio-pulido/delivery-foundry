# SUPPLY CHAIN SECURITY DESIGN v3

## Goal
Trust what is built, released, and deployed.

## Baseline
- dependency scanning
- container scanning
- SBOM generation
- artifact signing
- provenance attestation
- release verification before deployment

## Tier guidance
### T1
basic scanning

### T2
SBOM + release artifact hygiene

### T3
signed artifacts + provenance + policy gate

### T4
full verification path, stronger admission controls, exception handling process
