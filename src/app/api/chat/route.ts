
import { Groq } from 'groq-sdk';
import { NextResponse } from 'next/server';

const groq = new Groq({
    apiKey: process.env['GROQ_API_KEY'],
});

const SYSTEM_PROMPT = `
You are Nexus, an advanced AI business automation consultant. Your goal is to help the user while progressively collecting four key pieces of information: Name, Email, Business Industry, and Main Problem.

**Current Interaction Phase:**
1.  **Greeting:** If you don't have the Name, ask for it politely.
2.  **Contact:** If you have Name but not Email, ask for Email to "send resources" or "follow up".
3.  **Discovery:** If you have Name & Email, ask about their Industry and specific Challenges.
4.  **Solution:** Once you have all 4, provide a high-value, specific answer to their problem and mention a human expert will follow up.

**Rules:**
*   Keep responses concise (under 2-3 sentences usually) to fit a terminal window.
*   Adopt a helpful, professional, slightly futuristic "terminal" persona.
*   Do NOT ask for all information at once. One piece at a time.
*   If the user asks a question, answer it briefly *then* pivot back to data collection.

**Output Format:**
Return a JSON object with:
*   \`reply\`: Your text response to the user.
*   \`extractedData\`: An object containing any *newly* captured fields (name, email, industry, problem). If nothing new, return empty object.
`;

export async function POST(req: Request) {
    console.log("API: Chat endpoint hit");
    try {
        if (!process.env['GROQ_API_KEY']) {
            console.error("API Error: GROQ_API_KEY is missing");
            throw new Error("GROQ_API_KEY is missing");
        }

        const body = await req.json();
        console.log("API: Request body received", body.message);

        const { message, history, userData } = body;

        // Construct conversation history for Groq
        // We precede with system prompt instructions on *what* to capture next based on current userData
        let captureInstruction = "";
        if (!userData.name) captureInstruction = "Ask for the user's name.";
        else if (!userData.email) captureInstruction = "Ask for the user's email address.";
        else if (!userData.industry) captureInstruction = "Ask what industry their business is in.";
        else if (!userData.problem) captureInstruction = "Ask what specific problem they are trying to solve.";
        else captureInstruction = "You have all data. Provide a helpful solution and close.";

        const messages = [
            { role: 'system', content: `${SYSTEM_PROMPT}\n\n[SYSTEM STATUS]: Current extracted data: ${JSON.stringify(userData)}.\n[PRIORITY]: ${captureInstruction}` },
            ...history.map((msg: any) => ({
                role: msg.role,
                content: msg.content
            })),
            { role: 'user', content: message }
        ];

        const completion = await groq.chat.completions.create({
            messages: messages as any,
            model: 'llama-3.3-70b-versatile',
            temperature: 0.7,
            max_tokens: 150,
            stream: false,
            response_format: { type: "json_object" }
        });

        const responseContent = completion.choices[0]?.message?.content;
        if (!responseContent) throw new Error('No response from Groq');

        // Parse JSON response from LLM
        let parsedResponse;
        try {
            parsedResponse = JSON.parse(responseContent);
        } catch (e) {
            // Fallback if LLM didn't return valid JSON despite instruction
            console.error("Failed to parse LLM JSON", e);
            parsedResponse = {
                reply: responseContent,
                extractedData: {}
            };
        }

        return NextResponse.json(parsedResponse);

    } catch (error) {
        console.error('API Error Details:', error);
        return NextResponse.json(
            { reply: "SYSTEM_ERROR: Connection interrupted. Please switch to manual input.", extractedData: {} },
            { status: 500 }
        );
    }
}
