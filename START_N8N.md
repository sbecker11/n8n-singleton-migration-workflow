# 🚀 Start n8n for Singleton Migration Research

## Quick Start Options

### Option 1: Docker (Recommended)

```bash
# Start Docker Desktop first, then run:
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

### Option 2: NPM (Alternative)

```bash
# Install n8n globally
npm install n8n -g

# Start n8n
n8n start
```

### Option 3: NPX (Quick Test)

```bash
# Run without installing
npx n8n
```

## Access n8n

Once started, open your browser:
- URL: http://localhost:5678
- Username: admin
- Password: singleton2024

## Next Steps

After n8n is running, follow these steps to create your workflow:

1. **Create New Workflow**
   - Click "Workflows" → "+ New Workflow"
   - Name it: "Singleton Migration Research"

2. **Add First Node**
   - Click "+" → Search "Code" → Select "Code"
   - Name: "Analyze Project Structure"
   - Paste code from: `n8n_compatible_analyze_project.js`

3. **Add Second Node**
   - Click "+" → Search "Code" → Select "Code"
   - Name: "Identify Singleton Candidates"
   - Paste code from: `identify_singleton_candidates_fixed.js`

4. **Add Third Node**
   - Click "+" → Search "Code" → Select "Code"
   - Name: "Generate Conversion Plan"
   - Paste code from: `generate_conversion_plan_fixed.js`

5. **Connect Nodes**
   - Drag from Node 1 → Node 2 → Node 3

6. **Save and Execute**
   - Click "Save"
   - Click "Execute Workflow"

## Troubleshooting

### Docker not starting?
- Make sure Docker Desktop is installed and running
- Check Docker Desktop icon in your system tray

### Port 5678 already in use?
```bash
# Find what's using the port
lsof -i :5678

# Kill the process if needed
kill -9 <PID>
```

### Can't access n8n?
- Wait 30 seconds after starting for n8n to fully initialize
- Try http://127.0.0.1:5678 instead of localhost
- Check firewall settings

## Files Ready to Use

I've created these files in your workspace:
- `n8n_compatible_analyze_project.js` - Node 1 code
- `identify_singleton_candidates_fixed.js` - Node 2 code  
- `generate_conversion_plan_fixed.js` - Node 3 code

Simply copy and paste the contents into your n8n Code nodes!

