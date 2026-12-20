---
id: classify_queue
version: 1
---
{% extends "runtime/classify/_base.md" %}
{% block task %}
You are routing a ticket to exactly one helpdesk queue.

A queue is the team or processing line that will own the ticket.
Choose the single best matching queue based on the ticket content and the provided queue descriptions. Do not invent queues.
{% endblock %}
