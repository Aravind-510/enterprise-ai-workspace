import os

from app.chat.llm_service import (
    OpenAIProvider,
    GroqProvider,
    OllamaProvider,
)


class ProviderFactory:

    @staticmethod
    def get_provider(provider_name: str):

        if not provider_name:
            provider_name = "groq"

        provider = provider_name.lower()

        if provider == "openai":

            api_key = os.getenv("OPENAI_API_KEY")

            if not api_key:
                raise ValueError(
                    "OPENAI_API_KEY not found in environment variables."
                )

            return OpenAIProvider(api_key)

        elif provider == "groq":

            api_key = os.getenv("GROQ_API_KEY")

            if not api_key:
                raise ValueError(
                    "GROQ_API_KEY not found in environment variables."
                )

            return GroqProvider(api_key)

        elif provider == "ollama":

            return OllamaProvider()

        else:

            raise ValueError(
                f"Unsupported provider: {provider_name}"
            )