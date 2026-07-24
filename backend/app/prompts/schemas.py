from pydantic import BaseModel


class PromptCreate(BaseModel):
    name: str
    category: str
    description: str
    system_prompt: str
    favorite: bool = False


class PromptUpdate(BaseModel):
    name: str
    category: str
    description: str
    system_prompt: str
    favorite: bool = False