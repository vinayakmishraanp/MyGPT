import "dotenv/config";

const apiKey = process.env.Gemini_api;

const getOpenAIAPIResponse = async (message) => {
    try {
        const response = await fetch(
            "https://api.bazaarlink.ai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "qwen/qwen3.7-flash:free",
                    messages: [
                        {
                            role: "user",
                            content: message + " give without write any symble as */# like this"
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.log("API Error:", data);
            throw new Error(
                data.error?.message || "API request failed"
            );
        }

        const answer = data.choices?.[0]?.message?.content;

        if (!answer) {
            throw new Error("Assistant response not found");
        }

        return answer;

    } catch (error) {
        console.log("API Error:", error.message);
        throw error;
    }
};

export default getOpenAIAPIResponse;