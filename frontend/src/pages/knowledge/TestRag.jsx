import { useState } from "react";

import { askRAG } from "../../api/ragApi";

const TestRAG = () => {

    const [question, setQuestion] = useState("");

    const [answer, setAnswer] = useState("");

    const [loading, setLoading] = useState(false);

    const askQuestion = async () => {

        if (!question) return;

        try {

            setLoading(true);

            const result = await askRAG(question);

            setAnswer(result.answer);

        }

        catch (error) {

            console.error(error);

            alert("Request failed.");

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="p-6">

            <h2 className="text-2xl font-bold mb-4">

                Test Enterprise RAG

            </h2>

            <textarea

                value={question}

                onChange={(e) =>

                    setQuestion(e.target.value)

                }

                className="border w-full p-3 rounded"

                rows={4}

                placeholder="Ask about uploaded documents..."

            />

            <button

                onClick={askQuestion}

                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"

            >

                {

                    loading ?

                    "Thinking..." :

                    "Ask"

                }

            </button>

            {

                answer && (

                    <div className="mt-6 bg-gray-100 rounded p-4">

                        <h3 className="font-bold mb-2">

                            Answer

                        </h3>

                        <p>{answer}</p>

                    </div>

                )

            }

        </div>

    );

};

export default TestRAG;