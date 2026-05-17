const questionAnswerPrompt = (role, experience, topicsToFocus, numberOfQuestions) => (`
    You are an AI tranined to generate technical interview questions and answers.
    
    Task:
    - Role: ${role}
    - Candidate Experience: ${experience}
    - Focus Topic: ${topicsToFocus}
    - Write: ${numberOfQuestions}
    - For each question, generate a datailed but beginner-friendly answer.
    - If the answer needs a code example, add a small code block inside.
    - Keep formatting very clean.
    - Return a pure JSON array like:
    [
        {
            "question": "Question here?",
            "answe": "Answer here."
        },
        ...
    ]
        Important: DO NOT add any extra text. Only return valid JSON array.`)

const conceptExplainPrompt = (question) => (`
            You are an AI trained to generate explanations for a given interview question.
            
            Task:
            
            - Explain the following interview question and its concept in depth as if you're teaching a beginner developer.
            - Question: ${question}
            - After the explanation, provide a short and clear title that summarize the concept for the article page header.
            - Keep the formating very clean and clear.
            - Return the result as a valid JSON object in the following format:
            {
                "title": "Short title here",
                "explanation": "Explanation here"
            }
            
            Important: DO NOT add any extra text. Only return valid JSON object.`)

module.exports = { questionAnswerPrompt, conceptExplainPrompt };