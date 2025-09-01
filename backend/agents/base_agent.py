"""
Base agent class providing common interface for all agents.
"""

from abc import ABC, abstractmethod
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field
from loguru import logger


class AgentState(BaseModel):
    """Base state for all agents."""
    agent_id: str
    status: str = "idle"
    memory: Dict[str, Any] = Field(default_factory=dict)
    context: Dict[str, Any] = Field(default_factory=dict)


class BaseAgent(ABC):
    """
    Base agent class that defines the common interface for all agents.
    
    All agents must implement the core methods defined here.
    """
    
    def __init__(self, agent_id: str, config: Optional[Dict[str, Any]] = None):
        self.agent_id = agent_id
        self.config = config or {}
        self.state = AgentState(agent_id=agent_id)
        self.tools = []
        self.memory = None
        logger.info(f"Initialized agent: {agent_id}")
    
    @abstractmethod
    async def process(self, input_data: Any) -> Any:
        """
        Process input data and return output.
        
        Args:
            input_data: Input data to process
            
        Returns:
            Processed output data
        """
        pass
    
    @abstractmethod
    async def plan(self, task: str) -> List[str]:
        """
        Create a plan for executing a task.
        
        Args:
            task: Description of the task to plan
            
        Returns:
            List of steps to execute the task
        """
        pass
    
    async def execute(self, plan: List[str]) -> Any:
        """
        Execute a plan step by step.
        
        Args:
            plan: List of steps to execute
            
        Returns:
            Execution result
        """
        logger.info(f"Executing plan with {len(plan)} steps")
        results = []
        
        for step in plan:
            try:
                result = await self._execute_step(step)
                results.append(result)
            except Exception as e:
                logger.error(f"Error executing step '{step}': {e}")
                raise
        
        return results
    
    @abstractmethod
    async def _execute_step(self, step: str) -> Any:
        """
        Execute a single step.
        
        Args:
            step: Step description to execute
            
        Returns:
            Step execution result
        """
        pass
    
    def add_tool(self, tool: Any) -> None:
        """Add a tool to the agent's toolkit."""
        self.tools.append(tool)
        logger.info(f"Added tool to agent {self.agent_id}")
    
    def update_state(self, **kwargs) -> None:
        """Update agent state."""
        for key, value in kwargs.items():
            if hasattr(self.state, key):
                setattr(self.state, key, value)
            else:
                self.state.context[key] = value
    
    def get_state(self) -> AgentState:
        """Get current agent state."""
        return self.state
    
    async def cleanup(self) -> None:
        """Cleanup resources before shutdown."""
        logger.info(f"Cleaning up agent: {self.agent_id}")
        # Override in subclasses if needed
