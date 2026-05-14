# Vulnerability Report

---

## Report Header

**Target Repository:** [name / URL]
**Classification:** [Systems/Kernel | Browser/Sandbox | Native | Distributed | Proxy/Gateway | Web App | Java | .NET | CLI | PowerShell | CI/CD | Container | Cloud | Parsers | Serialization | Sandbox]
**Audit Date:** [YYYY-MM-DD]
**Scope:** [full repo | specific component | specific commit range]
**Methodology:** [list of loaded reference files]

---

## Summary

[Write 2-4 sentences in natural prose explaining what the target does, what you found, and why it matters. This should read like the opening paragraph of a bug bounty report, not a list of bullet points. Be specific about the vulnerability class and its real-world impact.]

---

## Root Cause Analysis

[Explain the root cause in flowing natural language. Describe what the code does, where the assumption breaks, and how the flaw manifests. Use an ASCII diagram if it helps illustrate the architecture or data flow, but keep the surrounding explanation in prose.]

[Then walk through the exploit path as a numbered list. Each step should reference exact file paths and line numbers. Write each step as a complete sentence that a human can follow.]

1. [First thing that happens, with file:line reference]
2. [Next step in the chain, with file:line reference]
3. [Continue until the vulnerability manifests]

---

## Proof of Concept

[Provide the PoC code, crafted input, or configuration needed to trigger the vulnerability. Use appropriate code blocks.]

```
[PoC code or payload here]
```

### Steps to Reproduce

[Write practical, copy-paste-ready steps. Each step should be a clear instruction with the exact command or action needed. Include expected output where helpful.]

1. [Setup step with exact command]
2. [Next step with exact command]
3. [Trigger step]
4. [Verify exploitation succeeded]

[After the steps, write a short paragraph explaining what the user should observe and why it confirms the vulnerability.]

---

## Impact

[Write 1-2 paragraphs in natural prose describing the real-world impact. Describe concrete attack scenarios, not abstract CIA triad ratings. Think about how a real attacker would use this and what damage they could cause.]

[If there are multiple impact scenarios (e.g., chaining with other bugs, different attacker positions), describe each as its own paragraph with a clear scenario label.]

**Impact Summary:**
- [One-line impact 1]
- [One-line impact 2]
- [One-line impact 3]

---

## Remediation

[Describe the recommended fix in natural language. If a code-level patch is clear, provide it as a diff.]

```diff
[Patch diff here]
```

[If there are short-term mitigations or long-term architectural recommendations, describe them in prose below the diff.]

---

## Validation Checklist

- [ ] Full code path traced from attacker input to vulnerable sink
- [ ] No hidden mitigations found that would block exploitation
- [ ] Preconditions verified as realistic in default/standard deployment
- [ ] PoC steps provided for manual reproduction
- [ ] Finding meets bug bounty rewardable bar (High/Critical)

---

## Limitations

[Document any assumptions made during analysis, areas not fully covered, and anything that warrants further investigation. Write in plain sentences.]
