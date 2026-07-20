from abc import ABC, abstractmethod
import httpx

from openai import AsyncOpenAI
from groq import AsyncGroq

from tenacity import retry, stop_after_attempt, wait_fixed


# ==========================================
# Base Provider
# ==========================================

class LLMProvider(ABC):

    @abstractmethod
    async def generate(self, prompt: str):
        pass

    @abstractmethod
    async def stream(self, prompt: str):
        pass


# ==========================================
# OpenAI Provider
# ==========================================

class OpenAIProvider(LLMProvider):

    def __init__(self, api_key: str):

        self.client = AsyncOpenAI(api_key=api_key)

        self.model = "gpt-4.1-mini"

    @retry(stop=stop_after_attempt(3), wait=wait_fixed(2))
    async def generate(self, prompt: str):

        response = await self.client.chat.completions.create(

            model=self.model,

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            temperature=0.7,

            max_tokens=500
        )

        return response.choices[0].message.content

    async def stream(self, prompt: str):

        stream = await self.client.chat.completions.create(

            model=self.model,

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            stream=True,

            temperature=0.7,

            max_tokens=500
        )

        async for chunk in stream:

            if chunk.choices[0].delta.content:

                yield chunk.choices[0].delta.content


# ==========================================
# Groq Provider
# ==========================================

class GroqProvider(LLMProvider):

    def __init__(self, api_key: str):

        self.client = AsyncGroq(api_key=api_key)

        self.model = "llama-3.3-70b-versatile"

    @retry(stop=stop_after_attempt(3), wait=wait_fixed(2))
    async def generate(self, prompt: str):

        response = await self.client.chat.completions.create(

            model=self.model,

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            temperature=0.7,

            max_tokens=500
        )

        return response.choices[0].message.content

    async def stream(self, prompt: str):

        stream = await self.client.chat.completions.create(

            model=self.model,

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            stream=True
        )

        async for chunk in stream:

            if chunk.choices[0].delta.content:

                yield chunk.choices[0].delta.content


# ==========================================
# Ollama Provider
# ==========================================

class OllamaProvider(LLMProvider):

    async def generate(self, prompt: str):

        async with httpx.AsyncClient(timeout=30) as client:

            response = await client.post(

                "http://localhost:11434/api/generate",

                json={
                    "model": "llama3",
                    "prompt": prompt,
                    "stream": False
                }

            )

            response.raise_for_status()

            return response.json()["response"]

    async def stream(self, prompt: str):

        async with httpx.AsyncClient(timeout=None) as client:

            async with client.stream(

                "POST",

                "http://localhost:11434/api/generate",

                json={
                    "model": "llama3",
                    "prompt": prompt,
                    "stream": True
                }

            ) as response:

                async for line in response.aiter_lines():

                    if line:

                        yield line


# ==========================================
# LLM Service
# ==========================================

class LLMService:

    def __init__(self, provider: LLMProvider):

        self.provider = provider

    async def generate(self, prompt: str):

        return await self.provider.generate(prompt)

    async def stream(self, prompt: str):

        async for token in self.provider.stream(prompt):

            yield token