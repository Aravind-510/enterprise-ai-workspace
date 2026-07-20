import asyncio
import os

from dotenv import load_dotenv

from app.chat.llm_service import GroqProvider

# Load environment variables from .env
load_dotenv()


async def main():
    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        print("Error: GROQ_API_KEY not found in .env")
        return

    provider = GroqProvider(api_key)

    try:
        response = await provider.generate(
            "Explain Artificial Intelligence in simple words."
        )

        print("\nAI Response:\n")
        print(response)

    except Exception as e:
        print(f"Error: {e}")


if __name__ == "__main__":
    asyncio.run(main())