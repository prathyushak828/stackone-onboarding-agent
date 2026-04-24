# AI Employee Onboarding Agent

> Automates employee onboarding across Greenhouse → 
> BambooHR → Notion → Slack using StackOne MCP server.

Built as a portfolio project to demonstrate StackOne's 
MCP integration capabilities.

## What it does

1. Fetches new hire from Greenhouse ATS (mock)
2. Creates employee record in BambooHR (HRIS)
3. Generates onboarding checklist page in Notion
4. Sends welcome message to Slack channel
5. Logs every action with full audit trail

## Tech stack

- StackOne MCP server — single integration gateway
- TypeScript + tsx
- BambooHR, Notion, Slack
- dotenv

## Architecture

Greenhouse (mock)
↓
StackOne MCP Server
↓
┌───┴───────────┐
↓               ↓
BambooHR        Notion
↓               ↓
Slack          audit-log.json


## Setup

```bash
git clone https://github.com/YOURNAME/stackone-onboarding-agent
cd stackone-onboarding-agent
npm install
cp .env.example .env
# Fill in your credentials in .env
npm run onboard
```

## Onboard a single person

```bash
npm run onboard -- john
```

## Onboard multiple people at once

```bash
npm run onboard -- john sarah alex
```

## Add a new candidate

Create a JSON file in src/mock/:

```json
{
  "id": "newperson001",
  "firstName": "New",
  "lastName": "Person",
  "email": "new.person@example.com",
  "role": "Software Engineer",
  "department": "Engineering",
  "startDate": "2026-06-01",
  "managerEmail": "manager@example.com"
}
```

Then run:
```bash
npm run onboard -- newperson
```

## What I'd add next

- Webhook trigger from Greenhouse (no manual candidate ID)
- Connecteam connector for deskless worker onboarding
- StackOne Defender for prompt injection scanning
- Email notification after onboarding completes

## Why StackOne

StackOne's MCP server acts as a single gateway to all 
integrations — no separate SDKs per provider, unified 
auth, and automatic audit logging via the Falcon engine.