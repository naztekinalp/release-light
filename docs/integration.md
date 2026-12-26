# Integration Guide

## GitHub Actions
```yaml
- name: Release Light
  run: npx ts-node src/index.ts
```

## Jenkins
Add a stage that collects coverage and bug counts, then calls the engine.

## Slack
Post the markdown summary from `toMarkdown()` to a release channel.

## Jira
Use custom fields or labels to feed critical bug count and risk flags.
