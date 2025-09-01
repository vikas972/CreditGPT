#!/usr/bin/env python3
"""
Example usage script for the Agentic AI Project.

This script demonstrates how to use the various agents and components.
"""

import asyncio
import sys
from pathlib import Path

# Add project root to path
project_root = Path(__file__).parent
sys.path.insert(0, str(project_root))

from agents import PlanningAgent, ExecutionAgent, MonitoringAgent
from agents.custom import ResearchAgent
from utils.logger import setup_logger, get_logger


async def example_planning_workflow():
    """Example of using the planning agent."""
    print("=== Planning Agent Example ===")
    
    # Create planning agent
    planner = PlanningAgent("example_planner")
    
    try:
        # Define a complex task
        task = "Create a comprehensive marketing strategy for a new AI product launch including market research, competitor analysis, target audience identification, and campaign planning"
        
        print(f"Task: {task}")
        print("\nCreating execution plan...")
        
        # Generate plan
        plan = await planner.plan(task)
        
        print(f"\nGenerated plan with {len(plan)} steps:")
        for i, step in enumerate(plan, 1):
            print(f"{i}. {step}")
        
        return plan
        
    finally:
        await planner.cleanup()


async def example_execution_workflow(plan):
    """Example of using the execution agent."""
    print("\n=== Execution Agent Example ===")
    
    # Create execution agent
    executor = ExecutionAgent("example_executor")
    
    try:
        print(f"Executing plan with {len(plan)} steps...")
        
        # Execute the plan
        results = await executor.execute(plan)
        
        print(f"\nExecution completed with {len(results)} results")
        
        # Show execution statistics
        stats = executor.get_execution_stats()
        print(f"\nExecution Statistics:")
        print(f"Total steps: {stats['total_steps']}")
        print(f"Successful: {stats['successful']}")
        print(f"Failed: {stats['failed']}")
        print(f"Success rate: {stats['success_rate']:.2%}")
        
        return results
        
    finally:
        await executor.cleanup()


async def example_monitoring_workflow():
    """Example of using the monitoring agent."""
    print("\n=== Monitoring Agent Example ===")
    
    # Create monitoring agent
    monitor = MonitoringAgent("example_monitor")
    
    try:
        # Monitor a hypothetical agent
        agent_id = "example_executor"
        print(f"Monitoring agent: {agent_id}")
        
        results = await monitor.monitor_agent(agent_id)
        
        print(f"\nMonitoring Results for {agent_id}:")
        print(f"Performance Score: {results['monitoring_results']['performance_score']:.2f}")
        print(f"Efficiency Score: {results['monitoring_results']['efficiency_score']:.2f}")
        print(f"Reliability Score: {results['monitoring_results']['reliability_score']:.2f}")
        
        print(f"\nRecommendations:")
        for rec in results['recommendations']:
            print(f"- {rec}")
        
        return results
        
    finally:
        await monitor.cleanup()


async def example_research_workflow():
    """Example of using the research agent."""
    print("\n=== Research Agent Example ===")
    
    # Create research agent
    researcher = ResearchAgent("example_researcher")
    
    try:
        # Define research query
        query = "Latest developments in large language models and their applications in business automation"
        print(f"Research Query: {query}")
        
        print("\nConducting research...")
        
        # Research the topic
        results = await researcher.research_topic(query)
        
        print(f"\nResearch completed!")
        print(f"Research Plan: {len(results['research_plan'])} steps")
        print(f"Findings: {len(results['findings'])} results")
        
        print(f"\nExecutive Summary:")
        print(results['report']['executive_summary'])
        
        print(f"\nKey Findings:")
        for i, finding in enumerate(results['findings'], 1):
            print(f"{i}. {finding}")
        
        return results
        
    finally:
        await researcher.cleanup()


async def example_complete_workflow():
    """Example of a complete workflow using multiple agents."""
    print("\n=== Complete Workflow Example ===")
    
    try:
        # Step 1: Planning
        print("Phase 1: Planning")
        plan = await example_planning_workflow()
        
        if not plan:
            print("No plan created, workflow cannot continue")
            return
        
        # Step 2: Execution
        print("\nPhase 2: Execution")
        results = await example_execution_workflow(plan)
        
        # Step 3: Monitoring
        print("\nPhase 3: Monitoring")
        await example_monitoring_workflow()
        
        print("\n=== Workflow Completed Successfully! ===")
        
    except Exception as e:
        print(f"Workflow failed: {e}")


async def main():
    """Main example function."""
    print("Agentic AI Project - Example Usage")
    print("=" * 50)
    
    # Setup logging
    setup_logger(log_level="INFO")
    logger = get_logger("example")
    
    try:
        # Run individual examples
        await example_planning_workflow()
        await example_execution_workflow(["1. Test step 1", "2. Test step 2"])
        await example_monitoring_workflow()
        await example_research_workflow()
        
        # Run complete workflow
        await example_complete_workflow()
        
        print("\nAll examples completed successfully!")
        
    except Exception as e:
        logger.error(f"Example failed: {e}")
        print(f"Error: {e}")
        return 1
    
    return 0


if __name__ == "__main__":
    # Run examples
    exit_code = asyncio.run(main())
    sys.exit(exit_code)
