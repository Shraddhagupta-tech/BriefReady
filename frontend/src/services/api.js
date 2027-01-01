
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
export async function analyzeProject(projectRequest) {
  const response = await fetch(
    `${API_BASE_URL}/api/analyze`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        project_request: projectRequest,
      }),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      typeof result.detail === "string"
        ? result.detail
        : "Unable to analyze project."
    );
  }

  if (!result.success || !result.data) {
    throw new Error("Invalid analysis response.");
  }

  return result.data;
}
