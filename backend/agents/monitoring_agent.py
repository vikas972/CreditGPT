"""
Monitoring agent responsible for observing and critiquing agent performance.
"""

from typing import Any, Dict, List, Optional
from .base_agent import BaseAgent
from loguru import logger


class MonitoringAgent(BaseAgent):
    """
    Observer/critic agent that monitors agent performance and provides feedback.
    
    This agent specializes in observing execution patterns, identifying
    issues, and suggesting improvements to other agents.
    """
    
    def __init__(self, agent_id: str, config: Optional[Dict[str, Any]] = None):
        super().__init__(agent_id, config)
        self.monitoring_targets = config.get("monitoring_targets", [])
        self.metrics = config.get("metrics", ["performance", "efficiency", "quality"])
        self.alert_thresholds = config.get("alert_thresholds", {})
        self.observation_history = []
        logger.info(f"Initialized monitoring agent: {agent_id}")
    
    async def process(self, input_data: Any) -> Any:
        """
        Process monitoring requests and return analysis results.
        
        Args:
            input_data: Data to monitor or monitoring request
            
        Returns:
            Monitoring analysis and recommendations
        """
        if isinstance(input_data, dict):
            return await self.analyze_performance(input_data)
        elif isinstance(input_data, str):
            return await self.monitor_agent(input_data)
        else:
            raise ValueError("Input must be a monitoring request dict or agent ID string")
    
    async def plan(self, task: str) -> List[str]:
        """
        Create a monitoring plan for a task.
        
        Args:
            task: Description of the monitoring task
            
        Returns:
            List of monitoring steps
        """
        logger.info(f"Creating monitoring plan for: {task}")
        
        return [
            "1. Define monitoring objectives",
            "2. Set up observation points",
            "3. Collect performance data",
            "4. Analyze patterns and trends",
            "5. Generate recommendations",
            "6. Implement monitoring feedback loop"
        ]
    
    async def _execute_step(self, step: str) -> Any:
        """
        Execute a monitoring step.
        
        Args:
            step: Step description to execute
            
        Returns:
            Step execution result
        """
        logger.info(f"Executing monitoring step: {step}")
        
        if "define" in step.lower():
            return await self._define_monitoring_objectives()
        elif "setup" in step.lower():
            return await self._setup_observation_points()
        elif "collect" in step.lower():
            return await self._collect_performance_data()
        elif "analyze" in step.lower():
            return await self._analyze_patterns()
        elif "generate" in step.lower():
            return await self._generate_recommendations()
        elif "implement" in step.lower():
            return await self._implement_feedback_loop()
        else:
            return await self._execute_generic_monitoring_step(step)
    
    async def monitor_agent(self, agent_id: str) -> Dict[str, Any]:
        """
        Monitor a specific agent's performance.
        
        Args:
            agent_id: ID of the agent to monitor
            
        Returns:
            Monitoring results and recommendations
        """
        logger.info(f"Monitoring agent: {agent_id}")
        
        # Collect agent data
        agent_data = await self._collect_agent_data(agent_id)
        
        # Analyze performance
        analysis = await self._analyze_agent_performance(agent_data)
        
        # Generate recommendations
        recommendations = await self._generate_agent_recommendations(analysis)
        
        # Record observation
        observation = {
            "agent_id": agent_id,
            "timestamp": self._get_timestamp(),
            "analysis": analysis,
            "recommendations": recommendations
        }
        self.observation_history.append(observation)
        
        return {
            "agent_id": agent_id,
            "monitoring_results": analysis,
            "recommendations": recommendations,
            "timestamp": observation["timestamp"]
        }
    
    async def analyze_performance(self, performance_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Analyze performance data and provide insights.
        
        Args:
            performance_data: Performance metrics and data
            
        Returns:
            Performance analysis and insights
        """
        logger.info("Analyzing performance data")
        
        analysis = {
            "overall_score": 0.0,
            "strengths": [],
            "weaknesses": [],
            "trends": [],
            "alerts": []
        }
        
        # Calculate overall score
        if "metrics" in performance_data:
            scores = []
            for metric, value in performance_data["metrics"].items():
                if isinstance(value, (int, float)):
                    scores.append(value)
            
            if scores:
                analysis["overall_score"] = sum(scores) / len(scores)
        
        # Identify strengths and weaknesses
        if "metrics" in performance_data:
            for metric, value in performance_data["metrics"].items():
                if isinstance(value, (int, float)):
                    if value >= 0.8:  # High performance threshold
                        analysis["strengths"].append(f"{metric}: {value:.2f}")
                    elif value <= 0.4:  # Low performance threshold
                        analysis["weaknesses"].append(f"{metric}: {value:.2f}")
        
        # Check for alerts
        analysis["alerts"] = await self._check_alert_thresholds(performance_data)
        
        return analysis
    
    async def _collect_agent_data(self, agent_id: str) -> Dict[str, Any]:
        """Collect data about a specific agent."""
        # This would typically interface with the agent's state and history
        return {
            "agent_id": agent_id,
            "status": "active",
            "metrics": {
                "response_time": 0.5,
                "success_rate": 0.95,
                "error_rate": 0.05,
                "efficiency": 0.87
            },
            "recent_activities": [
                {"action": "task_execution", "timestamp": "2024-01-01T10:00:00", "status": "success"},
                {"action": "planning", "timestamp": "2024-01-01T09:30:00", "status": "success"}
            ]
        }
    
    async def _analyze_agent_performance(self, agent_data: Dict[str, Any]) -> Dict[str, Any]:
        """Analyze performance of a specific agent."""
        metrics = agent_data.get("metrics", {})
        
        analysis = {
            "performance_score": 0.0,
            "efficiency_score": 0.0,
            "reliability_score": 0.0,
            "trends": [],
            "insights": []
        }
        
        # Calculate scores
        if "success_rate" in metrics:
            analysis["reliability_score"] = metrics["success_rate"]
        
        if "efficiency" in metrics:
            analysis["efficiency_score"] = metrics["efficiency"]
        
        # Overall performance score
        scores = [analysis["reliability_score"], analysis["efficiency_score"]]
        analysis["performance_score"] = sum(scores) / len(scores)
        
        # Generate insights
        if analysis["performance_score"] >= 0.9:
            analysis["insights"].append("Agent is performing excellently")
        elif analysis["performance_score"] >= 0.7:
            analysis["insights"].append("Agent is performing well with room for improvement")
        else:
            analysis["insights"].append("Agent needs attention and optimization")
        
        return analysis
    
    async def _generate_agent_recommendations(self, analysis: Dict[str, Any]) -> List[str]:
        """Generate recommendations based on performance analysis."""
        recommendations = []
        
        if analysis["performance_score"] < 0.8:
            recommendations.append("Review agent configuration and parameters")
            recommendations.append("Check for resource constraints or bottlenecks")
        
        if analysis["efficiency_score"] < 0.8:
            recommendations.append("Optimize agent algorithms and workflows")
            recommendations.append("Consider parallel processing for independent tasks")
        
        if analysis["reliability_score"] < 0.9:
            recommendations.append("Implement additional error handling")
            recommendations.append("Add retry mechanisms for failed operations")
        
        if not recommendations:
            recommendations.append("Continue current performance - no immediate changes needed")
        
        return recommendations
    
    async def _check_alert_thresholds(self, performance_data: Dict[str, Any]) -> List[str]:
        """Check if performance metrics exceed alert thresholds."""
        alerts = []
        
        for threshold_name, threshold_value in self.alert_thresholds.items():
            if threshold_name in performance_data.get("metrics", {}):
                actual_value = performance_data["metrics"][threshold_name]
                
                if isinstance(actual_value, (int, float)) and isinstance(threshold_value, (int, float)):
                    if actual_value < threshold_value:
                        alerts.append(f"ALERT: {threshold_name} ({actual_value}) below threshold ({threshold_value})")
        
        return alerts
    
    async def _define_monitoring_objectives(self) -> Dict[str, Any]:
        """Define monitoring objectives."""
        return {
            "objective": "Establish comprehensive monitoring framework",
            "key_metrics": self.metrics,
            "targets": self.monitoring_targets,
            "status": "defined"
        }
    
    async def _setup_observation_points(self) -> Dict[str, Any]:
        """Set up observation points for monitoring."""
        return {
            "observation_points": [
                "agent_execution_start",
                "agent_execution_complete",
                "error_occurrence",
                "performance_metrics_update"
            ],
            "status": "configured"
        }
    
    async def _collect_performance_data(self) -> Dict[str, Any]:
        """Collect performance data from monitoring points."""
        return {
            "data_collected": True,
            "sources": ["agent_logs", "performance_metrics", "error_logs"],
            "timestamp": self._get_timestamp()
        }
    
    async def _analyze_patterns(self) -> Dict[str, Any]:
        """Analyze collected data for patterns."""
        return {
            "patterns_identified": [
                "Performance varies by time of day",
                "Error rate increases with load",
                "Efficiency improves with warm-up"
            ],
            "analysis_complete": True
        }
    
    async def _generate_recommendations(self) -> Dict[str, Any]:
        """Generate recommendations based on analysis."""
        return {
            "recommendations": [
                "Implement load balancing during peak hours",
                "Add circuit breakers for error handling",
                "Implement agent warm-up procedures"
            ],
            "priority": "medium"
        }
    
    async def _implement_feedback_loop(self) -> Dict[str, Any]:
        """Implement monitoring feedback loop."""
        return {
            "feedback_loop": "active",
            "monitoring_interval": "5 minutes",
            "alert_channels": ["logs", "metrics", "dashboard"]
        }
    
    async def _execute_generic_monitoring_step(self, step: str) -> Dict[str, Any]:
        """Execute a generic monitoring step."""
        return {
            "step": step,
            "status": "completed",
            "result": f"Generic monitoring step executed: {step}"
        }
    
    def _get_timestamp(self) -> str:
        """Get current timestamp."""
        from datetime import datetime
        return datetime.now().isoformat()
    
    def get_monitoring_history(self) -> List[Dict[str, Any]]:
        """Get monitoring history."""
        return self.observation_history.copy()
    
    def get_monitoring_stats(self) -> Dict[str, Any]:
        """Get monitoring statistics."""
        if not self.observation_history:
            return {"total_observations": 0, "agents_monitored": 0}
        
        total = len(self.observation_history)
        agents = set(obs["agent_id"] for obs in self.observation_history)
        
        return {
            "total_observations": total,
            "agents_monitored": len(agents),
            "monitoring_coverage": len(agents) / max(len(self.monitoring_targets), 1) if self.monitoring_targets else 0
        }
