"""
Planning agent responsible for creating execution plans.
"""

from typing import Any, Dict, List, Optional
from .base_agent import BaseAgent
from loguru import logger


class PlanningAgent(BaseAgent):
    """
    Planner agent that creates detailed execution plans for tasks.
    
    This agent specializes in breaking down complex tasks into
    executable steps and optimizing execution order.
    """
    
    def __init__(self, agent_id: str, config: Optional[Dict[str, Any]] = None):
        super().__init__(agent_id, config)
        self.planning_strategies = config.get("planning_strategies", ["sequential", "parallel"])
        self.max_plan_length = config.get("max_plan_length", 20)
        logger.info(f"Initialized planning agent: {agent_id}")
    
    async def process(self, input_data: Any) -> Any:
        """
        Process planning requests and return execution plans.
        
        Args:
            input_data: Task description or planning request
            
        Returns:
            Structured execution plan
        """
        if isinstance(input_data, str):
            return await self.plan(input_data)
        elif isinstance(input_data, dict) and "task" in input_data:
            return await self.plan(input_data["task"])
        else:
            raise ValueError("Input must be a task string or dict with 'task' key")
    
    async def plan(self, task: str) -> List[str]:
        """
        Create a detailed execution plan for a task.
        
        Args:
            task: Description of the task to plan
            
        Returns:
            List of executable steps
        """
        logger.info(f"Planning task: {task}")
        
        # Analyze task complexity
        complexity = self._analyze_complexity(task)
        
        # Choose planning strategy
        strategy = self._select_strategy(complexity)
        
        # Generate plan based on strategy
        if strategy == "sequential":
            plan = await self._create_sequential_plan(task, complexity)
        elif strategy == "parallel":
            plan = await self._create_parallel_plan(task, complexity)
        else:
            plan = await self._create_hybrid_plan(task, complexity)
        
        # Validate and optimize plan
        plan = self._validate_plan(plan)
        plan = self._optimize_plan(plan)
        
        logger.info(f"Created plan with {len(plan)} steps using {strategy} strategy")
        return plan
    
    async def _execute_step(self, step: str) -> Any:
        """
        Execute a planning step (not typically used for planning agent).
        
        Args:
            step: Step description
            
        Returns:
            Step result
        """
        logger.warning("Planning agent does not typically execute steps directly")
        return {"status": "planning_complete", "step": step}
    
    def _analyze_complexity(self, task: str) -> Dict[str, Any]:
        """Analyze task complexity to determine planning approach."""
        # Simple heuristic analysis
        word_count = len(task.split())
        has_conditional = any(word in task.lower() for word in ["if", "when", "unless"])
        has_parallel = any(word in task.lower() for word in ["and", "also", "meanwhile"])
        
        return {
            "word_count": word_count,
            "has_conditional": has_conditional,
            "has_parallel": has_parallel,
            "complexity_score": word_count + (10 if has_conditional else 0) + (5 if has_parallel else 0)
        }
    
    def _select_strategy(self, complexity: Dict[str, Any]) -> str:
        """Select appropriate planning strategy based on complexity."""
        score = complexity["complexity_score"]
        
        if score < 20:
            return "sequential"
        elif score < 50:
            return "hybrid"
        else:
            return "parallel"
    
    async def _create_sequential_plan(self, task: str, complexity: Dict[str, Any]) -> List[str]:
        """Create a sequential execution plan."""
        # Simple sequential breakdown
        steps = [
            f"1. Analyze task requirements: {task}",
            "2. Gather necessary resources",
            "3. Execute primary task",
            "4. Validate results",
            "5. Clean up resources"
        ]
        
        return steps[:self.max_plan_length]
    
    async def _create_parallel_plan(self, task: str, complexity: Dict[str, Any]) -> List[str]:
        """Create a parallel execution plan."""
        steps = [
            "1. Decompose task into parallel components",
            "2. Identify dependencies between components",
            "3. Execute independent components in parallel",
            "4. Synchronize dependent components",
            "5. Merge results from all components",
            "6. Validate final output"
        ]
        
        return steps[:self.max_plan_length]
    
    async def _create_hybrid_plan(self, task: str, complexity: Dict[str, Any]) -> List[str]:
        """Create a hybrid sequential/parallel plan."""
        steps = [
            "1. Analyze task structure",
            "2. Identify sequential and parallel sections",
            "3. Plan sequential dependencies",
            "4. Plan parallel execution groups",
            "5. Create execution schedule",
            "6. Execute according to schedule",
            "7. Monitor progress and adjust",
            "8. Collect and validate results"
        ]
        
        return steps[:self.max_plan_length]
    
    def _validate_plan(self, plan: List[str]) -> List[str]:
        """Validate plan for completeness and feasibility."""
        if not plan:
            raise ValueError("Plan cannot be empty")
        
        if len(plan) > self.max_plan_length:
            logger.warning(f"Plan length {len(plan)} exceeds maximum {self.max_plan_length}")
            plan = plan[:self.max_plan_length]
        
        return plan
    
    def _optimize_plan(self, plan: List[str]) -> List[str]:
        """Optimize plan for efficiency and clarity."""
        # Remove redundant steps
        optimized = []
        for step in plan:
            if step not in optimized:
                optimized.append(step)
        
        # Ensure logical flow
        if optimized and not optimized[0].startswith("1."):
            optimized = [f"{i+1}. {step.split('. ', 1)[1] if '. ' in step else step}" 
                        for i, step in enumerate(optimized)]
        
        return optimized
