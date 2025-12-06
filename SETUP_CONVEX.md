# Convex Setup Instructions

## Quick Start

1. **Install Convex CLI**:
   ```bash
   npm install -g convex
   ```

2. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

3. **Login to Convex**:
   ```bash
   npx convex login
   ```

4. **Initialize Convex**:
   ```bash
   npx convex dev
   ```
   
   This will:
   - Create a new Convex project
   - Generate your deployment URL
   - Set up the database
   - Start watching for changes

5. **Copy the deployment URL** that appears in the terminal
   - It will look like: `https://xxxxx.convex.cloud`

6. **Create `.env` file** in the `frontend` directory:
   ```bash
   cp .env.example .env
   ```

7. **Add your Convex URL** to `.env`:
   ```
   VITE_CONVEX_URL=https://your-deployment-url.convex.cloud
   ```

8. **Install dependencies**:
   ```bash
   npm install
   ```

9. **Update MCP.json**:
   - Open `c:\Users\Ahmed\.cursor\mcp.json`
   - Replace the template values with your actual Convex credentials

10. **Start the React app**:
    ```bash
    npm run dev
    ```

## Using the Convex Chatbot

The Convex-powered chatbot is available as a separate component. To use it:

1. Import `ChatbotConvex` in your `App.jsx`
2. Add a route for it (e.g., `/chatbot-convex`)
3. The component will automatically connect to Convex and sync messages

## Testing

1. Open the chatbot page
2. Send a message
3. Check your Convex dashboard to see the data being stored
4. Messages will persist across page refreshes

## Troubleshooting

- **"VITE_CONVEX_URL is not set"**: Make sure you've created `.env` file with the URL
- **Connection errors**: Verify your Convex deployment is running (`npx convex dev`)
- **Schema errors**: Run `npx convex dev` to regenerate types


