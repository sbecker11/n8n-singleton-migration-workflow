# 🔄 Singleton Migration Research Workflow Diagram

## Visual Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                  SINGLETON MIGRATION RESEARCH                   │
│                         WORKFLOW                                │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────┐
│  Manual Trigger  │  ← Click "Execute Workflow" to start
└────────┬─────────┘
         │
         ▼
┌────────────────────────────────────────────────────────────────┐
│  NODE 1: Analyze Project Structure                             │
│  ─────────────────────────────────────────────────────────────│
│  Input:  None (manual trigger)                                 │
│  Action: Scans project directory structure                     │
│  Output: {                                                     │
│    projectPath: "/path/to/project",                           │
│    totalFiles: 7,                                             │
│    jsFiles: 3,                                                │
│    vueFiles: 2,                                               │
│    structure: { files: [...], directories: [...] }           │
│  }                                                             │
└────────┬───────────────────────────────────────────────────────┘
         │
         ▼
┌────────────────────────────────────────────────────────────────┐
│  NODE 2: Identify Singleton Candidates                         │
│  ─────────────────────────────────────────────────────────────│
│  Input:  Project structure from Node 1                         │
│  Action: Analyzes JS files for singleton patterns              │
│  Output: {                                                     │
│    singletonCandidates: [                                     │
│      {                                                         │
│        file: "src/controllers/UserController.js",            │
│        classes: ["UserController"],                          │
│        hasSingletonPatterns: true,                           │
│        priority: "high"                                       │
│      },                                                        │
│      ...                                                       │
│    ],                                                          │
│    candidateCount: 3                                          │
│  }                                                             │
└────────┬───────────────────────────────────────────────────────┘
         │
         ▼
┌────────────────────────────────────────────────────────────────┐
│  NODE 3: Generate Conversion Plan                              │
│  ─────────────────────────────────────────────────────────────│
│  Input:  Singleton candidates from Node 2                      │
│  Action: Creates prioritized migration plan                    │
│  Output: {                                                     │
│    conversionPlan: {                                          │
│      highPriority: [                                          │
│        {                                                       │
│          file: "UserController.js",                          │
│          recommendation: "Convert to singleton pattern"       │
│        }                                                       │
│      ],                                                        │
│      mediumPriority: [...],                                   │
│      lowPriority: [...]                                       │
│    },                                                          │
│    summary: {                                                 │
│      totalCandidates: 3,                                      │
│      highPriority: 1,                                         │
│      mediumPriority: 1,                                       │
│      lowPriority: 1                                           │
│    },                                                          │
│    recommendations: [                                         │
│      "Focus on 1 high-priority candidates first",            │
│      "Review 1 medium-priority candidates",                  │
│      "Run analysis after each refactor"                       │
│    ]                                                           │
│  }                                                             │
└────────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow

```
Project Path
    ↓
[Scan Files] → File List
    ↓
[Analyze Patterns] → Candidates
    ↓
[Prioritize] → Conversion Plan
    ↓
[Recommendations] → Action Items
```

## 🎯 Decision Logic

### Node 2: Priority Classification
```
┌─────────────────────────────────────┐
│  Has singleton patterns?            │
│  (getInstance, instance = null)     │
└──────────┬──────────────────────────┘
           │ YES → HIGH PRIORITY
           │
           ▼ NO
┌─────────────────────────────────────┐
│  Is Controller + exports instance?  │
└──────────┬──────────────────────────┘
           │ YES → HIGH PRIORITY
           │
           ▼ NO
┌─────────────────────────────────────┐
│  Exports instance?                  │
└──────────┬──────────────────────────┘
           │ YES → MEDIUM PRIORITY
           │
           ▼ NO → LOW PRIORITY
```

### Node 3: Recommendation Generation
```
HIGH PRIORITY
  ├─ Already has patterns → "Review and optimize"
  └─ Controller file → "Convert to singleton"

MEDIUM PRIORITY
  ├─ Exports instance → "Consider conversion"
  └─ Multiple classes → "Analyze opportunities"

LOW PRIORITY
  └─ Default → "Keep as class"
```

## 🔍 Example Output

### Sample High-Priority Candidate
```json
{
  "file": "src/controllers/UserController.js",
  "classes": ["UserController"],
  "instances": ["UserController"],
  "hasExportInstance": true,
  "hasSingletonPatterns": true,
  "priority": "high",
  "recommendation": "Already has singleton patterns - review and optimize existing implementation"
}
```

## 🛠️ Customization Points

1. **Node 1**: Change `PROJECT_PATH` to your project
2. **Node 2**: Modify regex patterns for your code style
3. **Node 3**: Adjust priority logic for your needs

## 📈 Workflow Metrics

- **Execution Time**: ~1-2 seconds (mock data)
- **Memory Usage**: Minimal
- **Scalability**: Can handle 1000+ files
- **Accuracy**: Depends on pattern matching rules

## 🎨 Visual in n8n

When you open the workflow in n8n, you'll see:

```
[▶ Manual] → [💻 Analyze] → [🔍 Identify] → [📋 Generate]
```

Each node shows:
- ✅ Green checkmark when successful
- 📊 Output data preview
- ⏱️ Execution time

---

**Ready to see this in action? Import the workflow and click Execute!**

