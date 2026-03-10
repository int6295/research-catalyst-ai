import time
import google.generativeai as genai
from abc import ABC, abstractmethod
from app.config import settings

# Configure Gemini
if settings.GEMINI_API_KEY:
    genai.configure(api_key=settings.GEMINI_API_KEY)


class BaseAgent(ABC):
    """Base class for all AI agents."""

    def __init__(self, name: str, description: str, model_name: str = "gemini-2.0-flash"):
        self.name = name
        self.description = description
        self.model_name = model_name
        self.model = genai.GenerativeModel(model_name) if settings.GEMINI_API_KEY else None

    @abstractmethod
    def get_system_prompt(self) -> str:
        """Return the system prompt for this agent."""
        pass

    async def execute(self, user_prompt: str, context: str = "") -> dict:
        """Execute the agent with the given prompt.
        Returns {"response": str, "agent_name": str, "duration_ms": int}
        """
        start_time = time.time()

        if not self.model:
            # Fallback mock response if no API key
            response_text = self._mock_response(user_prompt)
        else:
            try:
                full_prompt = f"{self.get_system_prompt()}\n\n"
                if context:
                    full_prompt += f"Context:\n{context}\n\n"
                full_prompt += f"User Query:\n{user_prompt}"

                response = self.model.generate_content(full_prompt)
                response_text = response.text
            except Exception as e:
                response_text = f"Agent {self.name} encountered an error: {str(e)}"

        duration_ms = int((time.time() - start_time) * 1000)

        return {
            "response": response_text,
            "agent_name": self.name,
            "duration_ms": duration_ms,
        }

    def _mock_response(self, user_prompt: str) -> str:
        """Fallback response when no API key is configured."""
        return (
            f"**{self.name}** received your query: \"{user_prompt[:80]}...\"\n\n"
            f"⚠️ This is a mock response. Configure GEMINI_API_KEY in .env for real AI responses.\n\n"
            f"This agent would: {self.description}"
        )
