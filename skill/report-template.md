# Vulnerability Report Template

---

## Report Header

```
Target Repository: [name / URL]
Classification:    [Systems/Kernel | Browser/Sandbox | Native | Distributed | ...]
Audit Date:        [YYYY-MM-DD]
Researcher:        [agent identifier]
Scope:             [full repo | specific component | specific commit range]
Methodology:       [loaded reference files]
```

---

## Executive Summary

[2-3 sentence overview of the engagement, target characterization, and most significant findings.]

---

## Target Fingerprint

| Attribute | Value |
|---|---|
| Primary Language(s) | |
| Framework / Runtime | |
| Architecture | |
| Build System | |
| Privilege Model | |
| Deployment Model | |
| Process Model | |
| External Interfaces | |
| Classification(s) | |

---

## Attack Surface Summary

[Enumeration of mapped attack surfaces and trust boundaries.]

---

## Findings

---

### Finding [N]: [Title]

**Severity:** Critical / High / Medium / Low
**Confidence:** Confirmed / High / Medium / Low
**CVSS (if applicable):** [score]
**CWE:** [CWE-ID]

#### Target Classification

[Which category this finding falls under — kernel, distributed, web, native, etc.]

#### Vulnerable Component

```
Component: [module / service / subsystem]
File(s):   [exact file paths]
Line(s):   [exact line numbers or ranges]
Function:  [function / method name]
```

#### Root Cause

[Technical description of the underlying flaw. What assumption was violated? What invariant was broken?]

#### Exploit Prerequisites

```
├── Attacker position:  [network / local / authenticated / unauthenticated]
├── Required access:    [what the attacker needs before exploiting]
├── Target state:       [any required target configuration or state]
├── Timing constraints: [race conditions, ordering requirements]
└── Other conditions:   [any additional requirements]
```

#### Exploit Path

```
[Step-by-step trace from attacker input to exploitable behavior]

1. Attacker controls [input] via [vector]
2. Input reaches [function/component] at [file:line]
3. [Describe processing / transformation]
4. Input passes through [validation/lack thereof] at [file:line]
5. Reaches vulnerable operation [operation] at [file:line]
6. Results in [exploitable behavior]
```

#### Data Flow Trace

```
Source:  [where attacker-controlled data enters]
   ↓
   [transformation 1 at file:line]
   ↓
   [transformation 2 at file:line]
   ↓
Sink:   [where the vulnerability manifests]
```

#### Proof of Concept

```
[Language-appropriate PoC code, crafted input, curl command, test harness, etc.]
```

**Steps to reproduce:**

1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected result:** [What happens when the exploit succeeds]
**Observed result:** [What was actually observed, if dynamically validated]

#### Impact

```
├── Confidentiality: [impact description]
├── Integrity:       [impact description]
├── Availability:    [impact description]
└── Scope:           [blast radius — single user, tenant, system, cluster, etc.]
```

[Narrative description of real-world impact. What can an attacker actually achieve?]

#### Exploit Chain Potential

[Can this finding be chained with others? If so, describe the chain and the amplified impact.]

#### Remediation

**Recommended fix:**

```
[Code-level fix or architectural recommendation]
```

**Short-term mitigation:**

[Immediate steps to reduce risk before a full fix is deployed.]

**Long-term recommendation:**

[Architectural or design changes to prevent this class of vulnerability.]

#### Assumptions & Limitations

- [Any assumptions made during analysis]
- [Limitations of the analysis — e.g., not dynamically validated, specific config assumed]
- [Areas that warrant further investigation]

#### Validation Status

- [ ] Static analysis only
- [ ] Dynamically validated
- [ ] PoC executed successfully
- [ ] Exploit chain demonstrated

---

## Findings Summary Table

| # | Title | Severity | Confidence | Component | Validated |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |

---

## Discarded Hypotheses

[Document hypotheses that were investigated but rejected, with reasoning. This demonstrates thoroughness and prevents future researchers from duplicating effort.]

| Hypothesis | Reason for Rejection |
|---|---|
| | |

---

## Scope Limitations

[Document any areas of the codebase that were not fully analyzed, and why.]

---

## Methodology Notes

[Document which reference modules were loaded, any deviations from standard methodology, and observations about the target that may inform future audits.]
