# n8n-nodes-healthcare-provider-leads

An [n8n](https://n8n.io/) community node that runs the **[Apify Healthcare Provider Leads](https://apify.com/renzomacar/healthcare-provider-leads)** Actor directly from your workflows.

Get **verified US doctor, dentist and clinic leads from the official NPI registry** — name, specialty, address and phone, plus emails and socials enriched from their websites. Verified NPI, license and location data for B2B medical outreach.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Usage](#usage) · [Resources](#resources)

## Installation

Follow the [community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n docs.

In n8n: **Settings → Community Nodes → Install** and enter:

```
n8n-nodes-healthcare-provider-leads
```

## Operations

- **Run Scraper** — runs the Healthcare Provider Leads Actor and returns one item per provider, with NPI, specialty, address, phone and enriched contact info.

## Credentials

This node runs the Actor on **Apify infrastructure billed to your own Apify account**, so you need an Apify API token.

1. Create a free account at [apify.com](https://apify.com/).
2. Copy your API token from **Settings → Integrations** (or use OAuth2).
3. In n8n, create an **Apify API** credential and paste your token.

You only pay Apify's standard **pay-per-result** price for the runs you trigger — there is no extra charge for using this node.

## Usage

1. Add the **Apify Healthcare Provider Leads** node to your workflow.
2. Select your Apify credential.
3. Choose the provider specialty (e.g. dentist), the US state or city, and the max number of leads.
4. Execute. Each result is returned as a separate item — pipe it straight into Google Sheets, a CRM, a database, or an AI agent.

This node is also **usable as a tool** by n8n AI Agents, so an agent can pull verified medical-provider leads on demand.

## Compatibility

- Requires n8n with community node support (self-hosted, or n8n Cloud where verified community nodes are enabled).
- Node.js >= 18.10.

## Resources

- [Actor on Apify Store](https://apify.com/renzomacar/healthcare-provider-leads)
- [Apify + n8n integration docs](https://docs.apify.com/platform/integrations/n8n)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)

## License

[MIT](LICENSE.md)
