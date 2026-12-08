# Trade-Off Table Format

Each ADR includes a trade-off table that visually compares alternatives across evaluation criteria. The table makes relative strengths and weaknesses immediately apparent through color coding.

## Color coding

- 🟢 **Significant advantage**: Strong positive impact on this criterion
- 🟡 **Acceptable trade-off**: Moderate impact or context-dependent
- 🔴 **Major concern**: Significant disadvantage requiring mitigation
- ⚪ **Not applicable**: Criterion doesn't apply to this alternative

Use 🟢 sparingly - only for clear, significant advantages. 🟡 should be the most common indicator since most real architectural decisions involve nuanced trade-offs, not clear winners and losers.

## Criteria selection

Choose 5-8 criteria most relevant to the specific decision. Pick from:
- Performance (throughput, latency, resource usage)
- Scalability (horizontal/vertical scaling)
- Maintainability (code clarity, debugging, documentation)
- Security (attack surface, compliance, access control)
- Operational complexity (deployment, monitoring, troubleshooting)
- Development velocity (time to implement, learning curve, tooling)
- Cost (infrastructure, licensing, development time)
- Flexibility (extensibility, vendor lock-in, future adaptability)

Don't use all of them. Only include criteria that actually differentiate the alternatives or were discussed in the meeting.

## Table structure

| Alternative | **Criterion 1** | **Criterion 2** | **Criterion 3** | **Criterion 4** |
|-------------|-----------------|-----------------|-----------------|-----------------|
| **Alternative A** | 🟢 Brief explanation | 🟡 Brief explanation | 🔴 Brief explanation | 🟡 Brief explanation |
| **Alternative B** | 🟡 Brief explanation | 🟢 Brief explanation | 🟡 Brief explanation | 🔴 Brief explanation |

Each cell needs a brief explanation - the emoji alone isn't enough. The text should explain *why* this alternative scores this way on this criterion in this specific context.

## Summary

After the table, include:

**Key insights:**
- Which alternative wins for which use case
- Major trade-offs and their implications
- Risk areas common across all alternatives

**Recommendation rationale:**
Why the chosen alternative provides the best balance given the stated priorities. Link back to the specific criteria that mattered most.

## Important

Present alternatives objectively. Even though one was ultimately selected, the table should fairly represent each option's strengths. Avoid bias toward the chosen alternative - the point is to document the trade-off landscape, not to justify a foregone conclusion.
