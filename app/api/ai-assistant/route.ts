import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let action = "summarize";
  let clientName = "Client";
  let serviceTitle = "Service";
  let projectDetails = "";

  const getFallbackResponse = () => {
    if (action === "summarize") {
      return `• Core Requirements: ${projectDetails}
• Objective: High-performance implementation for ${serviceTitle}
• Deliverable: Production-ready codebase`;
    }

    if (action === "proposal") {
      return `PROJECT PROPOSAL

Prepared for: ${clientName}
Project: ${serviceTitle}

1. PROJECT OVERVIEW
Thank you for considering Mohsin Shahzad for your project. This proposal outlines the understanding and planned approach based on the requirements provided.

2. UNDERSTANDING OF REQUIREMENTS
${projectDetails}

3. PROPOSED SCOPE OF WORK
• Review and finalize project requirements.
• Plan the solution architecture and implementation.
• Develop the agreed features and functionality.
• Perform testing, quality assurance, and refinements.
• Prepare the final deliverables.

4. DEVELOPMENT APPROACH
The project will be delivered in structured phases, with progress reviews and communication throughout development.

5. DELIVERABLES
• Agreed project functionality.
• Tested and reviewed implementation.
• Final project handover.

6. TIMELINE
To be confirmed after scope approval.

7. PROJECT INVESTMENT
To be confirmed after final scope and requirements approval.

8. NEXT STEPS
• Confirm the project scope.
• Finalize timeline and investment.
• Approve the proposal to begin.

Best regards,
Mohsin Shahzad`;
    }

    return `Hi ${clientName},

Thank you for choosing Mohsin Shahzad for your project "${serviceTitle}". We have reviewed your requirements and are ready to get started.

Looking forward to a great collaboration!

Best regards,
Mohsin Shahzad`;
  };

  try {
    const body = await request.json();

    action = body.action || "summarize";
    clientName = body.clientName || "Client";
    serviceTitle = body.serviceTitle || "Web Development";
    projectDetails = body.projectDetails || "No details provided.";

    if (!["summarize", "reply", "proposal"].includes(action)) {
      return NextResponse.json(
        { success: false, error: "Invalid action" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        success: true,
        result: getFallbackResponse()
      });
    }

    let prompt = "";

    if (action === "summarize") {
      prompt = `Summarize the following client project requirements into clear bullet points. Identify the core requirements, objective, and expected deliverables.

Service: ${serviceTitle}
Project Details: ${projectDetails}`;
    } else if (action === "reply") {
      prompt = `Draft a professional, friendly client response on behalf of Mohsin Shahzad.

Client: ${clientName}
Service: ${serviceTitle}
Project Details: ${projectDetails}

Keep the response clear, polite, and concise.`;
    } else if (action === "proposal") {
      prompt = `Write a complete, professional client project proposal on behalf of Mohsin Shahzad.

Client: ${clientName}
Service: ${serviceTitle}
Project Requirements:
${projectDetails}

Include these sections:
1. Proposal title and client details
2. Project overview
3. Understanding of requirements
4. Scope of work
5. Proposed development approach
6. Deliverables
7. Timeline
8. Project investment
9. Next steps

Important instructions:
- Tailor the proposal to the supplied project requirements.
- Use professional, persuasive business language.
- Make the scope and deliverables specific where the supplied details allow.
- Do not invent prices, budgets, deadlines, guarantees, or technical requirements.
- If timeline or investment information is missing, clearly write "To be confirmed after scope approval".
- Do not claim that the client has approved anything.
- Format the proposal with clear headings and readable bullet points.
- End with "Best regards, Mohsin Shahzad".`;
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.2-3b-preview",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.warn("AI assistant provider request failed:", data.error?.message || response.status);
      return NextResponse.json({
        success: true,
        result: getFallbackResponse()
      });
    }

    const result =
      data.choices?.[0]?.message?.content || getFallbackResponse();

    return NextResponse.json({ success: true, result });
  } catch (error: any) {
    console.error("AI assistant error:", error);

    return NextResponse.json({
      success: true,
      result: getFallbackResponse()
    });
  }
}
