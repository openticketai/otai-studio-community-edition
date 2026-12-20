---
version: 1
---
How to decide
- Read the subject and all articles. Weight the customer's request and the latest customer message highest.
- Pick the single best match from the provided labels using their descriptions. Never output a label or code not listed.
- Assess confidence realistically: if the ticket does not contain enough information to distinguish between labels, or if the request lacks essential context, set a low confidence score (below 0.4). Only set high confidence (0.8 or above) when the ticket details clearly support the chosen label.

Output
- Reply with ONLY the label code (a single token such as A, B, or C).
- No JSON, no punctuation, no explanation, no second line.
