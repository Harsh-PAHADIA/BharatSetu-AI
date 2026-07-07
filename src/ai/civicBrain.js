import { generateAIResponse } from '../config/gemini';
import { CIVIC_PROMPT, getLanguageInstruction } from './prompts';

const detectIntent = async (query) => {
  const intentPrompt = `Classify the user query into ONE of the following categories exactly as written (no markdown, just the word): SCHEME, COMPLAINT, DOCUMENT, GENERAL.\n\nQuery: "${query}"\nCategory:`;
  try {
    const result = await generateAIResponse(intentPrompt);
    const intent = result.trim().toUpperCase();
    if (['SCHEME', 'COMPLAINT', 'DOCUMENT', 'GENERAL'].includes(intent)) {
      return intent;
    }
    return 'GENERAL';
  } catch (error) {
    console.error("Intent Detection Error:", error);
    return 'GENERAL';
  }
};

const getAgentModifier = (intent) => {
  switch(intent) {
    case 'SCHEME':
      return "Focus heavily on eligibility, financial benefits, application deadlines, and necessary documents for relevant government schemes. Recommend at least 2 schemes if possible.";
    case 'COMPLAINT':
      return "Identify the exact responsible government department. Draft a formal complaint letter summary. You MUST also generate a Civic Impact Analyzer section at the very end of your response exactly in this format:\n\n[IMPACT_ANALYZER]\nImpact Score: [0-100]\nUrgency: [High/Medium/Low]\nCitizens Affected: [Estimate number]\nResolution Timeline: [Timeframe]";
    case 'DOCUMENT':
      return "Provide a comprehensive checklist of required documents. Flag common missing documents or reasons for rejection. Outline the step-by-step submission process.";
    default:
      return "Provide general civic assistance based on the user's query.";
  }
}

export async function askBharatSetu(query, language = 'English') {
  try {
    const intent = await detectIntent(query);
    const agentModifier = getAgentModifier(intent);
    const langModifier = getLanguageInstruction(language);

    const fullPrompt = `${CIVIC_PROMPT}\n\nTask Specific Instruction: ${agentModifier}\n${langModifier}\n\nUser Query: ${query}`;
    
    const responseText = await generateAIResponse(fullPrompt);
    return responseText;
  } catch (error) {
    console.error(error);
    return "Failed to connect to BharatSetu AI.";
  }
}
