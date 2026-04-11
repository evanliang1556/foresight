"""
llm.py — Shared LLM client wrapper supporting OpenAI and Gemini.
"""
import os
import re


async def _call_openai(system: str, user: str, json_mode: bool = False) -> str:
    from openai import AsyncOpenAI
    client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    kwargs = dict(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": system},
            {"role": "user", "content": user},
        ],
        temperature=0.3,
    )
    if json_mode:
        kwargs["response_format"] = {"type": "json_object"}
    response = await client.chat.completions.create(**kwargs)
    return response.choices[0].message.content


async def _call_gemini(system: str, user: str, json_mode: bool = False) -> str:
    import google.generativeai as genai
    genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
    model = genai.GenerativeModel(
        "gemini-1.5-flash",
        system_instruction=system,
    )
    response = await model.generate_content_async(user)
    return response.text


async def call_llm(system: str, user: str, json_mode: bool = False) -> str:
    provider = os.getenv("LLM_PROVIDER", "openai").lower()
    if provider == "gemini":
        return await _call_gemini(system, user, json_mode)
    return await _call_openai(system, user, json_mode)


def strip_markdown_fences(text: str) -> str:
    return re.sub(r"```json?\s*|\s*```", "", text.strip())
