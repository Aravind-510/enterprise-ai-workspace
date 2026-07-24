from fastapi import APIRouter, HTTPException

from app.prompts.schemas import (
    PromptCreate,
    PromptUpdate
)

from app.prompts.prompt_service import (
    get_all_prompts,
    create_prompt,
    update_prompt,
    delete_prompt
)

router = APIRouter(
    prefix="/api/v1/prompts",
    tags=["Prompt Library"]
)


@router.get("")
def get_prompts():

    return get_all_prompts()


@router.post("")
def add_prompt(
    prompt: PromptCreate
):

    return create_prompt(prompt)


@router.put("/{prompt_id}")
def edit_prompt(
    prompt_id: str,
    prompt: PromptUpdate
):

    updated = update_prompt(
        prompt_id,
        prompt
    )

    if not updated:

        raise HTTPException(
            status_code=404,
            detail="Prompt not found"
        )

    return updated


@router.delete("/{prompt_id}")
def remove_prompt(
    prompt_id: str
):

    return delete_prompt(prompt_id)