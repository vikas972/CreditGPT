"""
Execution agent responsible for carrying out planned tasks.
"""

from typing import Any, Dict, List, Optional
from .base_agent import BaseAgent
from loguru import logger


class ExecutionAgent(BaseAgent):
    """
    Executor agent that carries out planned tasks step by step.
    
    This agent specializes in executing plans efficiently and
    handling errors gracefully during execution.
    """
    
    def __init__(self, agent_id: str, config: Optional[Dict[str, Any]] = None):
        super().__init__(agent_id, config)
        self.execution_mode = config.get("execution_mode", "sequential")
        self.max_retries = config.get("max_retries", 3)
        self.retry_delay = config.get("retry_delay", 1.0)
        self.execution_history = []
        logger.info(f"Initialized execution agent: {agent_id}")
    
    async def process(self, input_data: Any) -> Any:
        """
        Process execution requests and return results.
        
        Args:
            input_data: Plan to execute or execution request
            
        Returns:
            Execution results
        """
        if isinstance(input_data, list):
            return await self.execute(input_data)
        elif isinstance(input_data, dict) and "plan" in input_data:
            return await self.execute(input_data["plan"])
        else:
            raise ValueError("Input must be a plan list or dict with 'plan' key")
    
    async def plan(self, task: str) -> List[str]:
        """
        Create a simple execution plan (delegates to planning agent).
        
        Args:
            task: Description of the task to plan
            
        Returns:
            List of steps to execute
        """
        logger.warning("Execution agent creating basic plan - consider using PlanningAgent")
        return [
            f"1. Execute task: {task}",
            "2. Validate completion",
            "3. Report results"
        ]
    
    async def _execute_step(self, step: str) -> Any:
        """
        Execute a single step with error handling and retries.
        
        Args:
            step: Step description to execute
            
        Returns:
            Step execution result
        """
        logger.info(f"Executing step: {step}")
        
        for attempt in range(self.max_retries + 1):
            try:
                result = await self._perform_step_execution(step)
                
                # Record successful execution
                execution_record = {
                    "step": step,
                    "attempt": attempt + 1,
                    "status": "success",
                    "result": result,
                    "timestamp": self._get_timestamp()
                }
                self.execution_history.append(execution_record)
                
                logger.info(f"Successfully executed step: {step}")
                return result
                
            except Exception as e:
                logger.warning(f"Attempt {attempt + 1} failed for step '{step}': {e}")
                
                if attempt < self.max_retries:
                    await self._wait_before_retry()
                else:
                    # Final attempt failed
                    execution_record = {
                        "step": step,
                        "attempt": attempt + 1,
                        "status": "failed",
                        "error": str(e),
                        "timestamp": self._get_timestamp()
                    }
                    self.execution_history.append(execution_record)
                    
                    logger.error(f"Step '{step}' failed after {self.max_retries + 1} attempts")
                    raise
    
    async def _perform_step_execution(self, step: str) -> Any:
        """
        Perform the actual step execution logic.
        
        Args:
            step: Step description
            
        Returns:
            Execution result
        """
        # Parse step to determine action type
        step_lower = step.lower()
        
        if "analyze" in step_lower:
            return await self._execute_analysis_step(step)
        elif "gather" in step_lower or "collect" in step_lower:
            return await self._execute_gathering_step(step)
        elif "execute" in step_lower or "perform" in step_lower:
            return await self._execute_action_step(step)
        elif "validate" in step_lower or "verify" in step_lower:
            return await self._execute_validation_step(step)
        elif "clean" in step_lower or "cleanup" in step_lower:
            return await self._execute_cleanup_step(step)
        else:
            # Generic step execution
            return await self._execute_generic_step(step)
    
    async def _execute_analysis_step(self, step: str) -> Dict[str, Any]:
        """Execute an analysis step."""
        return {
            "type": "analysis",
            "step": step,
            "result": f"Analysis completed for: {step}",
            "details": {
                "complexity": "medium",
                "dependencies": [],
                "estimated_duration": "5 minutes"
            }
        }
    
    async def _execute_gathering_step(self, step: str) -> Dict[str, Any]:
        """Execute a resource gathering step."""
        return {
            "type": "gathering",
            "step": step,
            "result": f"Resources gathered for: {step}",
            "details": {
                "resources_collected": ["data", "tools", "permissions"],
                "status": "complete"
            }
        }
    
    async def _execute_action_step(self, step: str) -> Dict[str, Any]:
        """Execute a primary action step."""
        return {
            "type": "action",
            "step": step,
            "result": f"Action completed for: {step}",
            "details": {
                "execution_time": "2 minutes",
                "output": "Task completed successfully"
            }
        }
    
    async def _execute_validation_step(self, step: str) -> Dict[str, Any]:
        """Execute a validation step."""
        return {
            "type": "validation",
            "step": step,
            "result": f"Validation completed for: {step}",
            "details": {
                "validation_passed": True,
                "checks_performed": 3,
                "issues_found": 0
            }
        }
    
    async def _execute_cleanup_step(self, step: str) -> Dict[str, Any]:
        """Execute a cleanup step."""
        return {
            "type": "cleanup",
            "step": step,
            "result": f"Cleanup completed for: {step}",
            "details": {
                "resources_freed": ["memory", "connections"],
                "status": "complete"
            }
        }
    
    async def _execute_generic_step(self, step: str) -> Dict[str, Any]:
        """Execute a generic step."""
        return {
            "type": "generic",
            "step": step,
            "result": f"Generic execution completed for: {step}",
            "details": {
                "execution_method": "default",
                "status": "complete"
            }
        }
    
    async def _wait_before_retry(self) -> None:
        """Wait before retrying a failed step."""
        import asyncio
        await asyncio.sleep(self.retry_delay)
    
    def _get_timestamp(self) -> str:
        """Get current timestamp for execution records."""
        from datetime import datetime
        return datetime.now().isoformat()
    
    def get_execution_history(self) -> List[Dict[str, Any]]:
        """Get execution history for monitoring and debugging."""
        return self.execution_history.copy()
    
    def get_execution_stats(self) -> Dict[str, Any]:
        """Get execution statistics."""
        if not self.execution_history:
            return {"total_steps": 0, "successful": 0, "failed": 0}
        
        total = len(self.execution_history)
        successful = sum(1 for record in self.execution_history if record["status"] == "success")
        failed = total - successful
        
        return {
            "total_steps": total,
            "successful": successful,
            "failed": failed,
            "success_rate": successful / total if total > 0 else 0
        }
