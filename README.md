# n8n-nodes-leadmetrics

This is an n8n community node that integrates with the [LeadMetrics](https://lead-metrics.com) API. It lets you track leads, deals, payments, and custom metrics directly from your n8n workflows.

## Installation

Follow the [n8n community node installation guide](https://docs.n8n.io/integrations/community-nodes/installation/).

In short:

1. Open **Settings > Community Nodes** in your n8n instance.
2. Enter `n8n-nodes-leadmetrics` and click **Install**.

## Authentication

This node authenticates via an **API Key** sent as an HTTP header.

1. In your LeadMetrics organization, navigate to your settings (owner access required).
2. Copy your API key.
3. In n8n, create a new **LeadMetrics API** credential and paste the key.

The credential is automatically verified against the LeadMetrics API when saved.

## Resources & Operations

### Lead

| Operation | Description |
|-----------|-------------|
| Create    | Send a new lead event to LeadMetrics |

**Required:** Campaign

**Optional:** Email, First Name, Last Name, Phone Number, Source, LM Session ID, Reference ID

---

### Deal

| Operation | Description |
|-----------|-------------|
| Create    | Send a new deal event to LeadMetrics |

**Required:** Campaign, Currency, Amount, Status (`won`, `lost`, `in_process`)

**Optional:** Email, Phone Number, LM Session ID, Reference ID, Stage

---

### Payment

| Operation | Description |
|-----------|-------------|
| Create    | Send a new payment event to LeadMetrics |

**Required:** Campaign, Amount, Currency

**Optional:** Email, Phone Number, Date, LM Session ID, Reference ID, Is Refunded, Refunded Amount, Refund Date

---

### Custom Metric

| Operation | Description |
|-----------|-------------|
| Add Value | Send a custom metric value to LeadMetrics |

**Required:** Campaign, Metric, Value

**Optional:** Email, Phone Number, LM Session ID, Create Date

## Features

- **Dynamic dropdowns** — Campaigns and custom metrics are loaded directly from your LeadMetrics account.
- **Batch processing** — Processes multiple input items in a single execution.
- **Continue on fail** — Optionally continues workflow execution even when individual items fail.

## Development

### Prerequisites

- Node.js
- npm
- n8n (installed globally or in a project)

### Setup

```bash
npm install
npm run build
```

### Commands

| Command              | Description                              |
|----------------------|------------------------------------------|
| `npm run build`      | Compile TypeScript and copy icon assets  |
| `npm run dev`        | Watch mode for development               |
| `npm run lint`       | Run ESLint on TypeScript files           |

### Local testing

To test the node locally with n8n, link it:

```bash
npm run build
npm link
cd /path/to/n8n
npm link n8n-nodes-leadmetrics
```

Then start n8n and the LeadMetrics node will appear in the node list.

## License

[MIT](https://opensource.org/licenses/MIT)
