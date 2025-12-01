// Fixed version for n8n Code node
const fs = require('fs');
const path = require('path');

// Get input from previous node
const input = $input.first().json;
const projectPath = input.projectPath;

function findSingletonCandidates(files) {
  const candidates = [];
  
  for (const file of files) {
    try {
      if (file.includes('.mjs') || file.includes('.js')) {
        const fullPath = path.join(projectPath, file);
        
        // Check if file exists before reading
        if (!fs.existsSync(fullPath)) {
          console.log(`File not found: ${fullPath}`);
          continue;
        }
        
        const content = fs.readFileSync(fullPath, 'utf8');
        
        // Look for class patterns that could be singletons
        const classMatches = content.match(/class\s+(\w+)/g) || [];
        const instanceMatches = content.match(/new\s+(\w+)/g) || [];
        const exportMatches = content.match(/export.*new\s+(\w+)/g) || [];
        const singletonPatterns = content.match(/getInstance|instance\s*=\s*null|private\s+constructor/g) || [];
        
        if (classMatches.length > 0 || instanceMatches.length > 0) {
          candidates.push({
            file,
            classes: classMatches.map(m => m.replace('class ', '')),
            instances: instanceMatches.map(m => m.replace('new ', '')),
            hasExportInstance: exportMatches.length > 0,
            hasSingletonPatterns: singletonPatterns.length > 0,
            fileSize: content.length,
            content: content.substring(0, 500) + '...' // First 500 chars
          });
        }
      }
    } catch (error) {
      console.log(`Error processing file ${file}:`, error.message);
    }
  }
  
  return candidates;
}

try {
  const candidates = findSingletonCandidates([
    ...input.structure.jsFiles,
    ...input.structure.mjsFiles
  ]);
  
  // Return in n8n's expected format
  return [
    {
      json: {
        ...input,
        singletonCandidates: candidates,
        candidateCount: candidates.length,
        analysisTimestamp: new Date().toISOString()
      }
    }
  ];
} catch (error) {
  // Return error in n8n format
  return [
    {
      json: {
        error: error.message,
        input: input,
        analysisTimestamp: new Date().toISOString()
      }
    }
  ];
} 