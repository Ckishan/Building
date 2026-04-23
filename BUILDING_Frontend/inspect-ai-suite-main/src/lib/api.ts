const API_BASE_URL = "http://127.0.0.1:8000";

export interface PredictionResponse {
  defect_type: string;
  confidence: number;
}

// Map backend defect types to frontend defect types
const mapDefectType = (backendType: string): string => {
  const typeMap: Record<string, string> = {
    "Algae": "moisture",
    "Major Crack": "crack",
    "Minor Crack": "crack",
    "Normal": "normal",
    "Peeling": "paint",
    "Spalling": "spalling",
    "Stain": "moisture",
  };
  return typeMap[backendType] || "normal";
};

// Determine severity based on defect type and confidence
const getSeverity = (defectType: string, confidence: number): "low" | "medium" | "high" | "none" => {
  if (defectType === "normal") return "none";
  if (confidence >= 85) return "high";
  if (confidence >= 70) return "medium";
  return "low";
};

// Get defect label
const getDefectLabel = (backendType: string): string => {
  const labelMap: Record<string, string> = {
    "Algae": "Algae Growth Detected",
    "Major Crack": "Structural Crack Detected",
    "Minor Crack": "Minor Surface Crack",
    "Normal": "Surface in Good Condition",
    "Peeling": "Paint Deterioration",
    "Spalling": "Spalling Damage",
    "Stain": "Surface Staining",
  };
  return labelMap[backendType] || "Unknown Defect";
};

// Get description
const getDescription = (backendType: string): string => {
  const descMap: Record<string, string> = {
    "Algae": "Biological growth detected on surface. May indicate moisture issues.",
    "Major Crack": "Significant structural fracture detected. Requires immediate attention.",
    "Minor Crack": "Surface fracture detected. Monitor for expansion.",
    "Normal": "No significant defects detected. Surface appears structurally sound.",
    "Peeling": "Surface coating showing signs of peeling or deterioration.",
    "Spalling": "Concrete or material surface spalling detected. Structural integrity may be compromised.",
    "Stain": "Surface staining detected. May indicate previous water damage or moisture.",
  };
  return descMap[backendType] || "Analysis complete.";
};

// Get recommendations
const getRecommendations = (backendType: string): string[] => {
  const recMap: Record<string, string[]> = {
    "Algae": [
      "Clean surface with appropriate cleaning solution",
      "Improve drainage and ventilation",
      "Apply anti-algae coating if applicable",
    ],
    "Major Crack": [
      "Schedule structural engineer inspection within 7 days",
      "Monitor crack width with crack gauge weekly",
      "Apply epoxy injection if width exceeds 0.3mm",
    ],
    "Minor Crack": [
      "Monitor crack for expansion",
      "Apply sealant to prevent water infiltration",
      "Document baseline measurement for tracking",
    ],
    "Normal": [
      "Continue routine visual inspections quarterly",
      "Document baseline condition for future reference",
      "Maintain preventive maintenance schedule",
    ],
    "Peeling": [
      "Sand affected areas to remove loose paint",
      "Apply primer before recoating",
      "Use weather-resistant exterior paint",
    ],
    "Spalling": [
      "Remove loose material from affected area",
      "Assess underlying structural condition",
      "Consider concrete repair or protective coating",
    ],
    "Stain": [
      "Identify and seal water entry points",
      "Improve drainage in affected area",
      "Consider surface cleaning or restoration",
    ],
  };
  return recMap[backendType] || ["Consult with a structural engineer"];
};

export async function predictDefect(imageFile: File) {
  try {
    const formData = new FormData();
    formData.append("file", imageFile);

    const startTime = performance.now();
    
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: "POST",
      body: formData,
    });

    const endTime = performance.now();
    const processingTime = Math.round(endTime - startTime);

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const data: PredictionResponse = await response.json();

    // Map backend response to frontend format
    const mappedDefectType = mapDefectType(data.defect_type);
    const severity = getSeverity(mappedDefectType, data.confidence);

    return {
      defect: mappedDefectType,
      label: getDefectLabel(data.defect_type),
      confidence: data.confidence,
      severity,
      description: getDescription(data.defect_type),
      recommendations: getRecommendations(data.defect_type),
      processingTime,
    };
  } catch (error) {
    console.error("Prediction error:", error);
    throw new Error(
      error instanceof Error
        ? error.message
        : "Failed to connect to backend. Ensure it's running on http://127.0.0.1:8000"
    );
  }
}
