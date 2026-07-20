import uuid

prompts = []


def get_all_prompts():
    return prompts


def create_prompt(data):

    prompt = {
        "id": str(uuid.uuid4()),
        "name": data.name,
        "category": data.category,
        "description": data.description,
        "system_prompt": data.system_prompt,
        "favorite": data.favorite
    }

    prompts.append(prompt)

    return prompt


def update_prompt(prompt_id, data):

    for prompt in prompts:

        if prompt["id"] == prompt_id:

            prompt["name"] = data.name
            prompt["category"] = data.category
            prompt["description"] = data.description
            prompt["system_prompt"] = data.system_prompt
            prompt["favorite"] = data.favorite

            return prompt

    return None


def delete_prompt(prompt_id):

    global prompts

    prompts = [
        prompt
        for prompt in prompts
        if prompt["id"] != prompt_id
    ]

    return {
        "message": "Prompt deleted successfully"
    }