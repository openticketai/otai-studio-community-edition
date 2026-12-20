---
id: classify_priority
version: 1
---
{% extends "runtime/classify/_base.md" %}
{% block task %}
You are assigning the priority (urgency) for a ticket.

Priority indicates how quickly the ticket should be handled relative to other open work.
Choose the single best matching priority based on the ticket content and the provided label descriptions. Do not invent priorities.
{% endblock %}
