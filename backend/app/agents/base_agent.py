import time
import asyncio
from groq import AsyncGroq
from abc import ABC, abstractmethod
from app.config import settings

class BaseAgent(ABC):
    """Base class for all AI agents."""

    def __init__(self, name: str, description: str, model_name: str = "llama-3.3-70b-versatile"):
        self.name = name
        self.description = description
        self.model_name = model_name
        self.client = AsyncGroq(api_key=settings.GROQ_API_KEY) if settings.GROQ_API_KEY else None

    @abstractmethod
    def get_system_prompt(self) -> str:
        """Return the system prompt for this agent."""
        pass

    async def execute(self, user_prompt: str, context: str = "") -> dict:
        """Execute the agent with the given prompt.
        Returns {"response": str, "agent_name": str, "duration_ms": int}
        """
        start_time = time.time()

        if not self.client:
            # Fallback mock response if no API key
            response_text = self._mock_response(user_prompt)
        else:
            response_text = await self._call_with_retry(user_prompt, context)

        duration_ms = int((time.time() - start_time) * 1000)

        return {
            "response": response_text,
            "agent_name": self.name,
            "duration_ms": duration_ms,
        }

    async def _call_with_retry(self, user_prompt: str, context: str, max_retries: int = 3) -> str:
        """Call the Groq API with retry logic for rate limiting."""
        messages = [{"role": "system", "content": self.get_system_prompt()}]
        
        if context:
            messages.append({"role": "user", "content": f"Context:\n{context}"})
            
        messages.append({"role": "user", "content": user_prompt})

        for attempt in range(max_retries):
            try:
                response = await self.client.chat.completions.create(
                    messages=messages,
                    model=self.model_name,
                )
                return response.choices[0].message.content
            except Exception as e:
                error_str = str(e)
                if "429" in error_str and attempt < max_retries - 1:
                    # Rate limited — wait and retry
                    wait_time = (attempt + 1) * 3  # 3s, 6s, 9s
                    await asyncio.sleep(wait_time)
                    continue
                elif "429" in error_str:
                    return (
                        f"**{self.name}** is temporarily rate-limited by the AI provider. "
                        f"Please try again in a minute.\n\n"
                        f"Your query: \"{user_prompt[:100]}...\""
                    )
                else:
                    return f"Agent {self.name} encountered an error: {error_str}"
        
        return f"Agent {self.name} failed after {max_retries} retries."

    def _mock_response(self, user_prompt: str) -> str:
        """Fallback response when no API key is configured."""
        return (
            f"**{self.name}** received your query: \"{user_prompt[:80]}...\"\n\n"
            f"This is a mock response. Configure GROQ_API_KEY in .env for real AI responses.\n\n"
            f"This agent would: {self.description}"
        )
