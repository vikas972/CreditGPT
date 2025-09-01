"""
Base tool interface for all tools.
"""

from abc import ABC, abstractmethod
from typing import Any, Dict, List, Optional, Union
from pydantic import BaseModel, Field
from loguru import logger


class ToolInput(BaseModel):
    """Input parameters for tool execution."""
    parameters: Dict[str, Any] = Field(default_factory=dict)
    context: Dict[str, Any] = Field(default_factory=dict)
    user_id: Optional[str] = None


class ToolOutput(BaseModel):
    """Output result from tool execution."""
    success: bool
    result: Any
    error_message: Optional[str] = None
    execution_time: float = 0.0
    metadata: Dict[str, Any] = Field(default_factory=dict)


class ToolMetadata(BaseModel):
    """Metadata describing a tool."""
    name: str
    description: str
    version: str = "1.0.0"
    author: Optional[str] = None
    tags: List[str] = Field(default_factory=list)
    input_schema: Dict[str, Any] = Field(default_factory=dict)
    output_schema: Dict[str, Any] = Field(default_factory=dict)
    rate_limit: Optional[float] = None  # requests per second
    cost_per_call: Optional[float] = None


class BaseTool(ABC):
    """
    Base tool interface that all tools must implement.
    
    This provides a common interface for tools including APIs, plugins, and functions.
    """
    
    def __init__(self, config: Optional[Dict[str, Any]] = None):
        self.config = config or {}
        self.metadata = self._create_metadata()
        self.usage_stats = {
            "total_calls": 0,
            "successful_calls": 0,
            "failed_calls": 0,
            "total_execution_time": 0.0,
            "last_used": None
        }
        self.is_enabled = True
        logger.info(f"Initialized tool: {self.metadata.name}")
    
    @abstractmethod
    async def execute(self, tool_input: ToolInput) -> ToolOutput:
        """
        Execute the tool with given input.
        
        Args:
            tool_input: Input parameters and context
            
        Returns:
            Tool execution result
        """
        pass
    
    @abstractmethod
    def _create_metadata(self) -> ToolMetadata:
        """
        Create tool metadata.
        
        Returns:
            Tool metadata instance
        """
        pass
    
    def validate_input(self, tool_input: ToolInput) -> bool:
        """
        Validate tool input according to schema.
        
        Args:
            tool_input: Input to validate
            
        Returns:
            True if input is valid, False otherwise
        """
        try:
            # Check required parameters
            required_params = self.metadata.input_schema.get("required", [])
            for param in required_params:
                if param not in tool_input.parameters:
                    logger.warning(f"Missing required parameter: {param}")
                    return False
            
            # Check parameter types (basic validation)
            for param_name, param_value in tool_input.parameters.items():
                expected_type = self.metadata.input_schema.get("properties", {}).get(param_name, {}).get("type")
                if expected_type and not self._validate_type(param_value, expected_type):
                    logger.warning(f"Parameter {param_name} has wrong type. Expected {expected_type}")
                    return False
            
            return True
            
        except Exception as e:
            logger.error(f"Input validation failed: {e}")
            return False
    
    def _validate_type(self, value: Any, expected_type: str) -> bool:
        """Validate if a value matches expected type."""
        try:
            if expected_type == "string":
                return isinstance(value, str)
            elif expected_type == "integer":
                return isinstance(value, int)
            elif expected_type == "number":
                return isinstance(value, (int, float))
            elif expected_type == "boolean":
                return isinstance(value, bool)
            elif expected_type == "array":
                return isinstance(value, list)
            elif expected_type == "object":
                return isinstance(value, dict)
            else:
                return True  # Unknown type, assume valid
        except Exception:
            return False
    
    async def execute_with_validation(self, tool_input: ToolInput) -> ToolOutput:
        """
        Execute tool with input validation and error handling.
        
        Args:
            tool_input: Input parameters and context
            
        Returns:
            Tool execution result
        """
        import time
        
        start_time = time.time()
        
        try:
            # Validate input
            if not self.validate_input(tool_input):
                return ToolOutput(
                    success=False,
                    result=None,
                    error_message="Input validation failed",
                    execution_time=time.time() - start_time
                )
            
            # Check if tool is enabled
            if not self.is_enabled:
                return ToolOutput(
                    success=False,
                    result=None,
                    error_message="Tool is disabled",
                    execution_time=time.time() - start_time
                )
            
            # Execute tool
            result = await self.execute(tool_input)
            
            # Update execution time
            result.execution_time = time.time() - start_time
            
            # Update usage statistics
            self._update_usage_stats(result)
            
            return result
            
        except Exception as e:
            execution_time = time.time() - start_time
            logger.error(f"Tool execution failed: {e}")
            
            # Update usage statistics for failed execution
            failed_result = ToolOutput(
                success=False,
                result=None,
                error_message=str(e),
                execution_time=execution_time
            )
            self._update_usage_stats(failed_result)
            
            return failed_result
    
    def _update_usage_stats(self, result: ToolOutput) -> None:
        """Update tool usage statistics."""
        import time
        
        self.usage_stats["total_calls"] += 1
        self.usage_stats["total_execution_time"] += result.execution_time
        self.usage_stats["last_used"] = time.time()
        
        if result.success:
            self.usage_stats["successful_calls"] += 1
        else:
            self.usage_stats["failed_calls"] += 1
    
    def get_usage_stats(self) -> Dict[str, Any]:
        """
        Get tool usage statistics.
        
        Returns:
            Dictionary with usage statistics
        """
        stats = self.usage_stats.copy()
        
        # Calculate derived statistics
        if stats["total_calls"] > 0:
            stats["success_rate"] = stats["successful_calls"] / stats["total_calls"]
            stats["average_execution_time"] = stats["total_execution_time"] / stats["total_calls"]
        else:
            stats["success_rate"] = 0.0
            stats["average_execution_time"] = 0.0
        
        return stats
    
    def get_metadata(self) -> ToolMetadata:
        """
        Get tool metadata.
        
        Returns:
            Tool metadata
        """
        return self.metadata
    
    def enable(self) -> None:
        """Enable the tool."""
        self.is_enabled = True
        logger.info(f"Tool {self.metadata.name} enabled")
    
    def disable(self) -> None:
        """Disable the tool."""
        self.is_enabled = False
        logger.info(f"Tool {self.metadata.name} disabled")
    
    def is_available(self) -> bool:
        """
        Check if tool is available for use.
        
        Returns:
            True if tool is available, False otherwise
        """
        return self.is_enabled
    
    def get_cost_estimate(self, tool_input: ToolInput) -> Optional[float]:
        """
        Get estimated cost for tool execution.
        
        Args:
            tool_input: Input parameters for cost estimation
            
        Returns:
            Estimated cost or None if not applicable
        """
        if self.metadata.cost_per_call is not None:
            return self.metadata.cost_per_call
        
        # Override in subclasses for dynamic cost calculation
        return None
    
    def get_rate_limit_info(self) -> Optional[Dict[str, Any]]:
        """
        Get rate limiting information.
        
        Returns:
            Rate limit info or None if not applicable
        """
        if self.metadata.rate_limit is not None:
            return {
                "requests_per_second": self.metadata.rate_limit,
                "current_usage": self.usage_stats["total_calls"]
            }
        
        return None
    
    async def health_check(self) -> bool:
        """
        Perform health check on the tool.
        
        Returns:
            True if tool is healthy, False otherwise
        """
        try:
            # Basic health check - override in subclasses for specific checks
            return self.is_enabled
        except Exception as e:
            logger.error(f"Health check failed: {e}")
            return False
    
    def reset_stats(self) -> None:
        """Reset usage statistics."""
        self.usage_stats = {
            "total_calls": 0,
            "successful_calls": 0,
            "failed_calls": 0,
            "total_execution_time": 0.0,
            "last_used": None
        }
        logger.info(f"Reset statistics for tool: {self.metadata.name}")
