"""
LangGraph - A Framework for Building Stateful Multi-Agent Applications

Key Concepts:

1. Graph
- The core structure that defines the flow of execution
- Created using langgraph.Graph()
- Contains nodes and edges that determine how agents interact

2. Nodes
- Individual components/agents that perform specific tasks
- Can be functions, tools, or agents
- Each node processes inputs and produces outputs
- Represented as vertices in the graph

3. Edges
- Connections between nodes that define the flow
- Can be:
  * Direct edges: Simple A -> B connections
  * Conditional edges: Flow depends on node output
  * Dynamic edges: Created during runtime

4. Special Nodes
- START: Entry point of the graph
- END: Exit point of the graph
- TOOLS: Reusable components that can be called by agents

5. Example Structure:

graph = Graph()

# Add nodes
graph.add_node("agent1", agent1_function)
graph.add_node("agent2", agent2_function)

# Add edges
graph.add_edge("agent1", "agent2")  # Direct edge
graph.add_conditional_edges(  # Conditional edge
    "agent2",
    lambda x: "end" if x["done"] else "agent1"
)

6. State Management
- Graphs maintain state between node executions
- State can be accessed and modified by nodes
- Enables complex multi-step reasoning

7. Execution Flow
- Starts at START node
- Follows edges based on conditions
- Continues until reaching END node
- Can include cycles and branching paths

8. Common Use Cases
- Multi-agent conversations
- Complex reasoning chains
- Decision trees
- Workflow automation


9. State Graph and Runnables

State Graph:
- Core concept in LangGraph for managing application state
- Maintains context and data between node executions
- Can be accessed and modified by any node
- Typically includes:
  * Messages/chat history
  * Intermediate results
  * Configuration settings
  * Agent states

Example State Graph:

"""

from typing import TypedDict, Annotated, Sequence, Dict
from langgraph.graph import StateGraph

class AgentState(TypedDict):
    message : str

def greeting_node(state: AgentState) -> AgentState:
    """ Simple node that greets the user """
    state["message"] = "Hello"+state["message"]+", how are you?"
    return state


graph = StateGraph(AgentState)

graph.add_node("greeter", greeting_node)
graph.set_entry_point("greeter")
graph.set_finish_point("greeter")

app = graph.compile()

from IPython.display import Image, display

display(Image(graph.get_graph().draw_mermaid_png()))