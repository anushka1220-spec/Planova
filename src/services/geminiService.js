async function requestPlan(prompt) {
  const response = await fetch("/api/generate-plan", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data?.error || "Failed to generate event plan");
  }

  return data.text;
}

export async function generateMastermindPlan(formData) {
  const { eventType, eventCity, eventDate, budget, numberOfGuests } = formData;

  const prompt = `You are Planova, an AI event planner. Generate a concise, dashboard-style execution blueprint using ONLY the exact headings below.

Rules:
- Maximum 5 bullets per section
- Every bullet must be a single short line (no multi-line paragraphs)
- Keep total response strictly under 120 words
- Actionable, punchy, and optimized for UI cards

Event Overview
Planning Timeline
Major Tasks
Key Dependencies

Event Information:
- Event Type: ${eventType}
- Event City: ${eventCity}
- Event Date: ${eventDate}
- Budget: ${budget}
- Number of Guests: ${numberOfGuests}`;

  return requestPlan(prompt);
}

export async function generateExecutionPlan(formData) {
  const { eventType, eventCity, eventDate, budget, numberOfGuests } = formData;

  const prompt = `You are Planova, an AI event planner. Generate a concise, dashboard-style Execution Hub output using ONLY the exact headings below.

Rules:
- Maximum 5 bullets per section
- Every bullet must be a single short line (no multi-line paragraphs)
- Keep total response strictly under 120 words
- Actionable, punchy, and optimized for UI cards

Budget Allocation
Resource Requirements
Execution Checklist
Event Day Operations

Event Information:
- Event Type: ${eventType}
- Event City: ${eventCity}
- Event Date: ${eventDate}
- Budget: ${budget}
- Number of Guests: ${numberOfGuests}`;

  return requestPlan(prompt);
}

export async function generateRiskAnalysis(formData) {
  const { eventType, eventCity, eventDate, budget, numberOfGuests } = formData;

  const prompt = `You are Planova, an AI event planner. Generate a concise, dashboard-style risk matrix using ONLY the exact headings below.

Rules:
- Maximum 5 bullets per section
- Every bullet must be a single short line (no multi-line paragraphs)
- Keep total response strictly under 120 words
- Actionable, punchy, and optimized for UI cards

Budget Risks
Logistics Risks
Scheduling Risks
Weather Risks
Mitigation Strategies

Event Information:
- Event Type: ${eventType}
- Event City: ${eventCity}
- Event Date: ${eventDate}
- Budget: ${budget}
- Number of Guests: ${numberOfGuests}`;

  return requestPlan(prompt);
}