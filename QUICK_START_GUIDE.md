# 🎯 Quick Start Guide: Singleton Migration Research Workflow

## ⚡ Fastest Way to Get Started (2 Minutes)

### Step 1: Start n8n
```bash
# Option A: Docker (if Docker Desktop is running)
docker run -it --rm --name n8n -p 5678:5678 n8nio/n8n

# Option B: NPX (no installation needed)
npx n8n
```

### Step 2: Access n8n
Open browser: **http://localhost:5678**

### Step 3: Import the Workflow
1. Click **"Workflows"** in the sidebar
2. Click **"Import from File"** or **"Import from URL"**
3. Select: `singleton-migration-research-workflow.json`
4. Click **"Import"**

### Step 4: Run It!
1. Click **"Execute Workflow"**
2. View results in each node

---

## 📁 Files You Have

| File | Purpose |
|------|---------|
| `singleton-migration-research-workflow.json` | **IMPORT THIS** - Complete workflow ready to use |
| `n8n_compatible_analyze_project.js` | Node 1 code (already in JSON) |
| `identify_singleton_candidates_fixed.js` | Node 2 code (already in JSON) |
| `generate_conversion_plan_fixed.js` | Node 3 code (already in JSON) |
| `START_N8N.md` | Detailed startup instructions |
| `QUICK_START_GUIDE.md` | This file |

---

## 🎨 Manual Setup (If Import Doesn't Work)

### Create Workflow from Scratch

1. **Create New Workflow**
   - Name: "Singleton Migration Research"

2. **Add Manual Trigger**
   - Search: "Manual Trigger"
   - This starts your workflow

3. **Add Node 1: Analyze Project Structure**
   - Type: Code
   - Copy code from: `n8n_compatible_analyze_project.js`

4. **Add Node 2: Identify Singleton Candidates**
   - Type: Code
   - Copy code from: `identify_singleton_candidates_fixed.js`

5. **Add Node 3: Generate Conversion Plan**
   - Type: Code
   - Copy code from: `generate_conversion_plan_fixed.js`

6. **Connect Them**
   ```
   Manual Trigger → Node 1 → Node 2 → Node 3
   ```

7. **Save & Execute**

---

## 🔧 Customize for Your Project

Edit the `PROJECT_PATH` in Node 1:

```javascript
// Line 6 in "Analyze Project Structure" node
const PROJECT_PATH = '/Users/sbecker11/YOUR-PROJECT-PATH';
```

---

## 📊 What You'll Get

The workflow will output:

### Node 1 Output:
- Total files count
- JavaScript/Vue/MJS file counts
- Directory structure

### Node 2 Output:
- List of singleton candidates
- Files with existing singleton patterns
- Priority classification

### Node 3 Output:
- **High Priority** - Files to convert first
- **Medium Priority** - Files to review
- **Low Priority** - Files to keep as-is
- **Recommendations** - Action items

---

## 🐛 Troubleshooting

### n8n won't start?
```bash
# Check if port 5678 is in use
lsof -i :5678

# Kill the process
kill -9 <PID>
```

### Can't import workflow?
- Make sure file path is correct
- Try copying JSON content and pasting directly in n8n

### Code node errors?
- Make sure you're using "Code" node type (not "Function")
- Check that all three nodes are connected properly

---

## 🎓 Next Steps

1. ✅ Import and run the workflow
2. ✅ Review the output
3. ✅ Customize the PROJECT_PATH
4. ✅ Add real file scanning (GitHub API, etc.)
5. ✅ Export results to CSV or database

---

## 💡 Tips

- **Mock Data**: Current version uses mock data - perfect for testing
- **Real Data**: To analyze real files, add HTTP Request nodes to fetch from GitHub API
- **Automation**: Set up a schedule trigger to run analysis daily/weekly
- **Notifications**: Add email/Slack nodes to send results

---

## 🚀 You're Ready!

Everything is set up. Just:
1. Start n8n
2. Import `singleton-migration-research-workflow.json`
3. Click "Execute Workflow"

**Happy automating! 🎉**

