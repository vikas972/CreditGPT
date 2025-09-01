#!/usr/bin/env python3
"""
CLI script for running agents in the Agentic AI Project.
"""

import asyncio
import argparse
import sys
from pathlib import Path
from typing import Optional

# Add project root to path
project_root = Path(__file__).parent.parent
sys.path.insert(0, str(project_root))

from agents import PlanningAgent, ExecutionAgent, MonitoringAgent
from agents.custom import ResearchAgent
from utils.logger import setup_logger, get_logger


async def run_planning_agent(task: str, config: Optional[dict] = None) -> None:
    """Run the planning agent with a given task."""
    logger = get_logger("planning_agent")
    logger.info(f"Starting planning agent with task: {task}")
    
    agent = PlanningAgent("planner_001", config)
    
    try:
        # Create plan
        plan = await agent.plan(task)
        logger.info(f"Created plan with {len(plan)} steps:")
        
        for i, step in enumerate(plan, 1):
            print(f"{i}. {step}")
        
        return plan
        
    except Exception as e:
        logger.error(f"Planning failed: {e}")
        raise
    finally:
        await agent.cleanup()


async def run_execution_agent(plan: list, config: Optional[dict] = None) -> None:
    """Run the execution agent with a given plan."""
    logger = get_logger("execution_agent")
    logger.info(f"Starting execution agent with plan of {len(plan)} steps")
    
    agent = ExecutionAgent("executor_001", config)
    
    try:
        # Execute plan
        results = await agent.execute(plan)
        logger.info(f"Execution completed with {len(results)} results")
        
        # Show execution statistics
        stats = agent.get_execution_stats()
        print(f"\nExecution Statistics:")
        print(f"Total steps: {stats['total_steps']}")
        print(f"Successful: {stats['successful']}")
        print(f"Failed: {stats['failed']}")
        print(f"Success rate: {stats['success_rate']:.2%}")
        
        return results
        
    except Exception as e:
        logger.error(f"Execution failed: {e}")
        raise
    finally:
        await agent.cleanup()


async def run_monitoring_agent(agent_id: str, config: Optional[dict] = None) -> None:
    """Run the monitoring agent to monitor another agent."""
    logger = get_logger("monitoring_agent")
    logger.info(f"Starting monitoring agent to monitor: {agent_id}")
    
    agent = MonitoringAgent("monitor_001", config)
    
    try:
        # Monitor the specified agent
        results = await agent.monitor_agent(agent_id)
        logger.info("Monitoring completed")
        
        print(f"\nMonitoring Results for {agent_id}:")
        print(f"Performance Score: {results['monitoring_results']['performance_score']:.2f}")
        print(f"Efficiency Score: {results['monitoring_results']['efficiency_score']:.2f}")
        print(f"Reliability Score: {results['monitoring_results']['reliability_score']:.2f}")
        
        print(f"\nRecommendations:")
        for rec in results['recommendations']:
            print(f"- {rec}")
        
        return results
        
    except Exception as e:
        logger.error(f"Monitoring failed: {e}")
        raise
    finally:
        await agent.cleanup()


async def run_research_agent(query: str, config: Optional[dict] = None) -> None:
    """Run the custom research agent with a query."""
    logger = get_logger("research_agent")
    logger.info(f"Starting research agent with query: {query}")
    
    agent = ResearchAgent("researcher_001", config)
    
    try:
        # Research the query
        results = await agent.research_topic(query)
        logger.info("Research completed")
        
        print(f"\nResearch Results for: {query}")
        print(f"Research Plan: {len(results['research_plan'])} steps")
        print(f"Findings: {len(results['findings'])} results")
        
        print(f"\nExecutive Summary:")
        print(results['report']['executive_summary'])
        
        print(f"\nKey Findings:")
        for i, finding in enumerate(results['findings'], 1):
            print(f"{i}. {finding}")
        
        return results
        
    except Exception as e:
        logger.error(f"Research failed: {e}")
        raise
    finally:
        await agent.cleanup()


async def run_workflow(task: str, config: Optional[dict] = None) -> None:
    """Run a complete workflow: plan -> execute -> monitor."""
    logger = get_logger("workflow")
    logger.info(f"Starting complete workflow for task: {task}")
    
    try:
        # Step 1: Planning
        print("=== PLANNING PHASE ===")
        plan = await run_planning_agent(task, config)
        
        if not plan:
            logger.error("No plan created, workflow cannot continue")
            return
        
        # Step 2: Execution
        print("\n=== EXECUTION PHASE ===")
        results = await run_execution_agent(plan, config)
        
        # Step 3: Monitoring
        print("\n=== MONITORING PHASE ===")
        await run_monitoring_agent("executor_001", config)
        
        logger.info("Workflow completed successfully")
        
    except Exception as e:
        logger.error(f"Workflow failed: {e}")
        raise


def main():
    """Main CLI entry point."""
    parser = argparse.ArgumentParser(description="Agentic AI Project - Agent Runner")
    parser.add_argument("--task", "-t", help="Task description for planning/execution")
    parser.add_argument("--agent", "-a", choices=["planning", "execution", "monitoring", "research", "workflow"],
                       help="Type of agent to run")
    parser.add_argument("--plan", "-p", help="Execution plan (for execution agent)")
    parser.add_argument("--monitor", "-m", help="Agent ID to monitor")
    parser.add_argument("--query", "-q", help="Research query (for research agent)")
    parser.add_argument("--config", "-c", help="Path to configuration file")
    parser.add_argument("--log-level", "-l", default="INFO", 
                       choices=["DEBUG", "INFO", "WARNING", "ERROR"],
                       help="Logging level")
    parser.add_argument("--log-file", help="Path to log file")
    
    args = parser.parse_args()
    
    # Setup logging
    setup_logger(
        log_level=args.log_level,
        log_file=args.log_file
    )
    
    logger = get_logger("main")
    logger.info("Starting Agentic AI Project")
    
    # Load configuration if specified
    config = None
    if args.config:
        try:
            import yaml
            with open(args.config, 'r') as f:
                config = yaml.safe_load(f)
            logger.info(f"Loaded configuration from: {args.config}")
        except Exception as e:
            logger.error(f"Failed to load configuration: {e}")
            return 1
    
    try:
        if args.agent == "planning" or (args.task and not args.agent):
            if not args.task:
                print("Error: Task description required for planning agent")
                return 1
            asyncio.run(run_planning_agent(args.task, config))
            
        elif args.agent == "execution":
            if args.plan:
                # Execute specific plan
                plan = args.plan.split(',')
                asyncio.run(run_execution_agent(plan, config))
            elif args.task:
                # Create plan and execute
                asyncio.run(run_workflow(args.task, config))
            else:
                print("Error: Plan or task required for execution agent")
                return 1
                
        elif args.agent == "monitoring":
            agent_id = args.monitor or "default_agent"
            asyncio.run(run_monitoring_agent(agent_id, config))
            
        elif args.agent == "research":
            query = args.query or args.task
            if not query:
                print("Error: Query or task required for research agent")
                return 1
            asyncio.run(run_research_agent(query, config))
            
        elif args.agent == "workflow":
            if not args.task:
                print("Error: Task description required for workflow")
                return 1
            asyncio.run(run_workflow(args.task, config))
            
        else:
            print("Error: Please specify an agent type or task")
            parser.print_help()
            return 1
            
    except KeyboardInterrupt:
        logger.info("Operation cancelled by user")
        return 130
    except Exception as e:
        logger.error(f"Operation failed: {e}")
        return 1
    
    logger.info("Agentic AI Project completed successfully")
    return 0


if __name__ == "__main__":
    sys.exit(main())
