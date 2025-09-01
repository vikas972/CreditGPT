"""
Unit tests for agents.
"""

import pytest
import asyncio
from unittest.mock import Mock, patch

# Import agents to test
from agents import PlanningAgent, ExecutionAgent, MonitoringAgent
from agents.custom import ResearchAgent


class TestPlanningAgent:
    """Test cases for PlanningAgent."""
    
    @pytest.fixture
    def agent(self):
        """Create a planning agent instance."""
        return PlanningAgent("test_planner")
    
    @pytest.mark.asyncio
    async def test_agent_initialization(self, agent):
        """Test agent initialization."""
        assert agent.agent_id == "test_planner"
        assert agent.state.status == "idle"
        assert len(agent.planning_strategies) > 0
    
    @pytest.mark.asyncio
    async def test_plan_creation(self, agent):
        """Test plan creation."""
        task = "Test task for planning"
        plan = await agent.plan(task)
        
        assert isinstance(plan, list)
        assert len(plan) > 0
        assert all(isinstance(step, str) for step in plan)
    
    @pytest.mark.asyncio
    async def test_complexity_analysis(self, agent):
        """Test task complexity analysis."""
        simple_task = "Simple task"
        complex_task = "Complex task with multiple conditions and parallel operations"
        
        simple_complexity = agent._analyze_complexity(simple_task)
        complex_complexity = agent._analyze_complexity(complex_task)
        
        assert simple_complexity["complexity_score"] < complex_complexity["complexity_score"]
        assert "complexity_score" in simple_complexity
        assert "word_count" in simple_complexity


class TestExecutionAgent:
    """Test cases for ExecutionAgent."""
    
    @pytest.fixture
    def agent(self):
        """Create an execution agent instance."""
        return ExecutionAgent("test_executor")
    
    @pytest.mark.asyncio
    async def test_agent_initialization(self, agent):
        """Test agent initialization."""
        assert agent.agent_id == "test_executor"
        assert agent.state.status == "idle"
        assert agent.max_retries == 3
    
    @pytest.mark.asyncio
    async def test_step_execution(self, agent):
        """Test step execution."""
        step = "Test step execution"
        result = await agent._execute_step(step)
        
        assert isinstance(result, dict)
        assert "type" in result
        assert "step" in result
        assert "result" in result
    
    @pytest.mark.asyncio
    async def test_execution_history(self, agent):
        """Test execution history tracking."""
        # Execute a few steps
        await agent._execute_step("Step 1")
        await agent._execute_step("Step 2")
        
        history = agent.get_execution_history()
        assert len(history) == 2
        assert history[0]["step"] == "Step 1"
        assert history[1]["step"] == "Step 2"


class TestMonitoringAgent:
    """Test cases for MonitoringAgent."""
    
    @pytest.fixture
    def agent(self):
        """Create a monitoring agent instance."""
        return MonitoringAgent("test_monitor")
    
    @pytest.mark.asyncio
    async def test_agent_initialization(self, agent):
        """Test agent initialization."""
        assert agent.agent_id == "test_monitor"
        assert agent.state.status == "idle"
        assert len(agent.metrics) > 0
    
    @pytest.mark.asyncio
    async def test_performance_analysis(self, agent):
        """Test performance analysis."""
        performance_data = {
            "metrics": {
                "response_time": 0.5,
                "success_rate": 0.95,
                "error_rate": 0.05
            }
        }
        
        analysis = await agent.analyze_performance(performance_data)
        
        assert "overall_score" in analysis
        assert "strengths" in analysis
        assert "weaknesses" in analysis
        assert isinstance(analysis["overall_score"], float)
    
    @pytest.mark.asyncio
    async def test_agent_monitoring(self, agent):
        """Test agent monitoring functionality."""
        agent_id = "test_target_agent"
        results = await agent.monitor_agent(agent_id)
        
        assert "agent_id" in results
        assert "monitoring_results" in results
        assert "recommendations" in results
        assert results["agent_id"] == agent_id


class TestResearchAgent:
    """Test cases for ResearchAgent."""
    
    @pytest.fixture
    def agent(self):
        """Create a research agent instance."""
        return ResearchAgent("test_researcher")
    
    @pytest.mark.asyncio
    async def test_agent_initialization(self, agent):
        """Test agent initialization."""
        assert agent.agent_id == "test_researcher"
        assert agent.state.status == "idle"
        assert len(agent.data_sources) > 0
    
    @pytest.mark.asyncio
    async def test_research_topic(self, agent):
        """Test research topic functionality."""
        topic = "Test research topic"
        results = await agent.research_topic(topic)
        
        assert "topic" in results
        assert "research_plan" in results
        assert "findings" in results
        assert "report" in results
        assert results["topic"] == topic
    
    @pytest.mark.asyncio
    async def test_research_plan(self, agent):
        """Test research plan creation."""
        task = "Research planning test"
        plan = await agent.plan(task)
        
        assert isinstance(plan, list)
        assert len(plan) > 0
        assert all("research" in step.lower() or "analyze" in step.lower() for step in plan)


# Integration tests
class TestAgentIntegration:
    """Integration tests for agent interactions."""
    
    @pytest.mark.asyncio
    async def test_planning_to_execution_workflow(self):
        """Test complete planning to execution workflow."""
        # Create agents
        planner = PlanningAgent("integration_planner")
        executor = ExecutionAgent("integration_executor")
        
        try:
            # Plan a task
            task = "Integration test task"
            plan = await planner.plan(task)
            
            assert len(plan) > 0
            
            # Execute the plan
            results = await executor.execute(plan)
            
            assert len(results) == len(plan)
            
        finally:
            await planner.cleanup()
            await executor.cleanup()
    
    @pytest.mark.asyncio
    async def test_monitoring_integration(self):
        """Test monitoring integration with other agents."""
        # Create agents
        executor = ExecutionAgent("monitored_executor")
        monitor = MonitoringAgent("integration_monitor")
        
        try:
            # Execute some steps to generate data
            await executor._execute_step("Test step 1")
            await executor._execute_step("Test step 2")
            
            # Monitor the executor
            results = await monitor.monitor_agent("monitored_executor")
            
            assert results["agent_id"] == "monitored_executor"
            assert "monitoring_results" in results
            
        finally:
            await executor.cleanup()
            await monitor.cleanup()


if __name__ == "__main__":
    # Run tests if executed directly
    pytest.main([__file__, "-v"])
