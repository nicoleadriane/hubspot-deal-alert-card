# HubSpot Deal Alert Card

CRM card for the HubSpot Deal object that displays color-coded alerts based on a deal property percentage:

- **Green (success)** — Property is exactly 100%
- **Yellow (warning)** — Property is below 100%
- **Red (error)** — Property is above 100%

## Setup

### Prerequisites

- [HubSpot CLI](https://developers.hubspot.com/docs/platform/install-and-use-the-cli) installed
- A HubSpot developer account or sandbox

### Configuration

1. Edit `src/app/extensions/DealAlertCard.jsx` and change `PROPERTY_NAME` to your deal property's internal name:

```js
const PROPERTY_NAME = "your_custom_property";
```

2. Authenticate with HubSpot:

```bash
hs auth
```

3. Run locally for development:

```bash
hs project dev
```

4. Deploy to your HubSpot account:

```bash
hs project upload
```

## How It Works

The card reads the specified deal property value and displays:

| Value | Alert Color | Message |
|-------|-------------|---------|
| = 100% | Green (success) | On Target |
| > 100% | Red (error) | Above Target |
| < 100% | Yellow (warning) | Below Target |

## Customization

To change the property being monitored, update `PROPERTY_NAME` in `DealAlertCard.jsx`. The default is `hs_deal_stage_probability` — replace it with any numeric deal property.
