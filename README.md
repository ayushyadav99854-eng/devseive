# Grok Weather Forecast Chatbot on n8n

This repository contains an n8n AI Chatbot workflow configured to run as a **Weather Forecast Assistant** using **xAI's Grok model** and the native **OpenMeteo tool**.

## 🚀 Features
- **Grok-2 Integration**: Leverages Grok's reasoning power via an OpenAI-compatible interface.
- **Real-Time Weather Data**: Connected to the `OpenMeteo` tool, allowing the chatbot to look up temperature, forecasts, wind, and precipitation for any city in the world dynamically.
- **Interactive Chat Interface**: Includes memory (Window Buffer Memory) to remember context over conversations.

---

## 🚀 Setup & Getting Started

### 1. Start n8n
If you haven't started n8n yet, you can spin it up using the included `docker-compose.yml` file:

```bash
docker compose up -d
```
Once started, n8n will be running at [http://localhost:5678](http://localhost:5678).

---

### 2. Import the Chatbot Workflow

1. Open your n8n dashboard in your browser.
2. Create a new workflow.
3. Click the three dots `...` in the top-right corner of the canvas and select **Import from File**.
4. Select the [grok_chatbot_workflow.json](./grok_chatbot_workflow.json) file.

*(Alternatively, you can copy the contents of `grok_chatbot_workflow.json` and paste it directly onto the n8n canvas using `Ctrl + V`).*

---

### 3. Configure your xAI (Grok) Credentials

1. Get your API Key from the [xAI Console](https://console.x.ai/).
2. In the n8n workflow canvas, double-click the **OpenAI Chat Model** node.
3. Under **Credential for OpenAI API**, select **Create New Credential**.
4. Paste your **xAI API Key** into the **ApiKey** field.
5. Save the credentials.

> [!NOTE]
> Since xAI provides an OpenAI-compatible API, this workflow uses the standard `OpenAI Chat Model` node pointing to xAI's base URL (`https://api.x.ai/v1`) and the `grok-2` model for optimal backward-compatibility and reliability .

---

### 4. Chat with Grok Weather Assistant

1. Click **Chat** at the bottom of the n8n editor canvas to open the testing interface.
2. Type: *"What is the weather forecast for Paris today?"*
3. The agent will automatically call the **OpenMeteo tool**, retrieve the live coordinates/weather, and answer you using the Grok model.
