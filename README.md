# Upkeep for Home Assistant

A custom Home Assistant integration for tracking recurring home maintenance,
consumable replacements and service intervals.

> Early scaffold: the integration installs and sets up from the UI, but does
> not create any entities yet.

## Installation

### HACS (custom repository)

1. In HACS, open the menu and choose **Custom repositories**.
2. Add `https://github.com/KawOwio/ha-upkeep` with category **Integration**.
3. Install **Upkeep** and restart Home Assistant.

### Manual

Copy `custom_components/upkeep` into your Home Assistant `config/custom_components/`
folder and restart.

## Setup

Go to **Settings → Devices & services → Add integration** and search for **Upkeep**.

## Development

```bash
python3.13 -m venv .venv
. .venv/bin/activate
pip install -r requirements_test.txt
pytest
```

CI runs the tests, Home Assistant's `hassfest` validation and HACS validation
on every pull request.
