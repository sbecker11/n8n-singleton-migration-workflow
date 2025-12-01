// Fixed version for n8n Code node

// Get input from previous node
const input = $input.first().json;

function generateConversionPlan(candidates) {
  const plan = {
    highPriority: [],
    mediumPriority: [],
    lowPriority: [],
    recommendations: [],
    summary: {
      totalCandidates: candidates.length,
      highPriority: 0,
      mediumPriority: 0,
      lowPriority: 0
    }
  };
  
  for (const candidate of candidates) {
    const priority = determinePriority(candidate);
    const recommendation = generateRecommendation(candidate);
    
    const candidateWithRecommendation = { 
      ...candidate, 
      priority,
      recommendation 
    };
    
    if (priority === 'high') {
      plan.highPriority.push(candidateWithRecommendation);
      plan.summary.highPriority++;
    } else if (priority === 'medium') {
      plan.mediumPriority.push(candidateWithRecommendation);
      plan.summary.mediumPriority++;
    } else {
      plan.lowPriority.push(candidateWithRecommendation);
      plan.summary.lowPriority++;
    }
  }
  
  // Generate overall recommendations
  plan.recommendations = generateOverallRecommendations(plan);
  
  return plan;
}

function determinePriority(candidate) {
  // High priority: Core controllers with single instances
  if (candidate.file.includes('Controller') && candidate.hasExportInstance) {
    return 'high';
  }
  
  // High priority: Files with existing singleton patterns
  if (candidate.hasSingletonPatterns) {
    return 'high';
  }
  
  // Medium priority: Utility classes with instances
  if (candidate.hasExportInstance) {
    return 'medium';
  }
  
  // Medium priority: Large files with many classes
  if (candidate.classes.length > 2 && candidate.fileSize > 1000) {
    return 'medium';
  }
  
  // Low priority: Everything else
  return 'low';
}

function generateRecommendation(candidate) {
  if (candidate.hasSingletonPatterns) {
    return 'Already has singleton patterns - review and optimize existing implementation';
  } else if (candidate.file.includes('Controller')) {
    return 'Convert to singleton pattern - core application component';
  } else if (candidate.hasExportInstance) {
    return 'Consider singleton conversion - utility component';
  } else if (candidate.classes.length > 2) {
    return 'Multiple classes detected - analyze for singleton opportunities';
  } else {
    return 'Keep as class - framework-agnostic utility';
  }
}

function generateOverallRecommendations(plan) {
  const recommendations = [];
  
  if (plan.summary.highPriority > 0) {
    recommendations.push(`Focus on ${plan.summary.highPriority} high-priority candidates first`);
  }
  
  if (plan.summary.mediumPriority > 0) {
    recommendations.push(`Review ${plan.summary.mediumPriority} medium-priority candidates for optimization`);
  }
  
  if (plan.summary.totalCandidates === 0) {
    recommendations.push('No singleton candidates found - consider manual review of core components');
  }
  
  recommendations.push('Run this analysis after each major refactor to track progress');
  
  return recommendations;
}

try {
  const conversionPlan = generateConversionPlan(input.singletonCandidates || []);
  
  // Return in n8n's expected format
  return [
    {
      json: {
        ...input,
        conversionPlan,
        summary: conversionPlan.summary,
        recommendations: conversionPlan.recommendations,
        generatedAt: new Date().toISOString()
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
        generatedAt: new Date().toISOString()
      }
    }
  ];
} 