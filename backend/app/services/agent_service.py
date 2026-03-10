from app.agents.literature_agent import LiteratureAgent
from app.agents.trend_agent import TrendAgent
from app.agents.gap_agent import GapAgent
from app.agents.methodology_agent import MethodologyAgent
from app.agents.grant_agent import GrantAgent
from app.agents.novelty_agent import NoveltyAgent
from app.agents.director_agent import DirectorAgent


class AgentService:
    """Singleton service that manages all AI agents."""

    def __init__(self):
        self.agents = {
            "literature": LiteratureAgent(),
            "trend": TrendAgent(),
            "gap": GapAgent(),
            "methodology": MethodologyAgent(),
            "grant": GrantAgent(),
            "novelty": NoveltyAgent(),
            "director": DirectorAgent(),
        }

    def get_agent(self, agent_key: str):
        return self.agents.get(agent_key)

    async def chat(self, message: str, context: str = "") -> dict:
        """Route a chat message to the Research Director agent."""
        director = self.agents["director"]
        return await director.execute(message, context)

    async def search_literature(self, query: str, context: str = "") -> dict:
        agent = self.agents["literature"]
        return await agent.execute(query, context)

    async def analyze_trends(self, topic: str, context: str = "") -> dict:
        agent = self.agents["trend"]
        return await agent.execute(topic, context)

    async def identify_gaps(self, topic: str, context: str = "") -> dict:
        agent = self.agents["gap"]
        return await agent.execute(topic, context)

    async def design_methodology(self, research_problem: str, context: str = "") -> dict:
        agent = self.agents["methodology"]
        return await agent.execute(research_problem, context)

    async def generate_proposal(self, details: str, context: str = "") -> dict:
        agent = self.agents["grant"]
        return await agent.execute(details, context)

    async def score_novelty(self, research_description: str, context: str = "") -> dict:
        agent = self.agents["novelty"]
        return await agent.execute(research_description, context)


# Global singleton
agent_service = AgentService()
