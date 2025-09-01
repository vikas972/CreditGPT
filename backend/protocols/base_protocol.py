"""
Base protocol class for communication protocols.
"""

from abc import ABC, abstractmethod
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field
from loguru import logger


class Message(BaseModel):
    """Base message structure for all protocols."""
    sender: str
    recipient: str
    message_type: str
    payload: Any
    timestamp: str = Field(default_factory=lambda: __import__("datetime").datetime.now().isoformat())
    message_id: str = Field(default_factory=lambda: __import__("uuid").uuid4().hex)


class ProtocolConfig(BaseModel):
    """Base configuration for all protocols."""
    protocol_name: str
    version: str = "1.0.0"
    enabled: bool = True
    timeout: float = 30.0
    max_message_size: int = 1024 * 1024  # 1MB
    retry_attempts: int = 3


class BaseProtocol(ABC):
    """
    Base protocol class that defines the common interface for all communication protocols.
    
    All protocols must implement the core methods defined here.
    """
    
    def __init__(self, config: Optional[ProtocolConfig] = None):
        self.config = config or ProtocolConfig(protocol_name=self.__class__.__name__)
        self.connections = {}
        self.message_history = []
        self.is_active = False
        logger.info(f"Initialized protocol: {self.config.protocol_name}")
    
    @abstractmethod
    async def connect(self, endpoint: str, credentials: Optional[Dict[str, Any]] = None) -> bool:
        """
        Establish connection to an endpoint.
        
        Args:
            endpoint: Connection endpoint
            credentials: Optional authentication credentials
            
        Returns:
            True if connection successful, False otherwise
        """
        pass
    
    @abstractmethod
    async def disconnect(self, endpoint: str) -> bool:
        """
        Disconnect from an endpoint.
        
        Args:
            endpoint: Endpoint to disconnect from
            
        Returns:
            True if disconnection successful, False otherwise
        """
        pass
    
    @abstractmethod
    async def send_message(self, message: Message) -> bool:
        """
        Send a message through the protocol.
        
        Args:
            message: Message to send
            
        Returns:
            True if message sent successfully, False otherwise
        """
        pass
    
    @abstractmethod
    async def receive_message(self, timeout: Optional[float] = None) -> Optional[Message]:
        """
        Receive a message from the protocol.
        
        Args:
            timeout: Timeout for receiving message
            
        Returns:
            Received message or None if timeout
        """
        pass
    
    async def broadcast_message(self, message: Message, recipients: List[str]) -> Dict[str, bool]:
        """
        Broadcast a message to multiple recipients.
        
        Args:
            message: Message to broadcast
            recipients: List of recipient IDs
            
        Returns:
            Dictionary mapping recipient IDs to success status
        """
        results = {}
        
        for recipient in recipients:
            try:
                broadcast_message = Message(
                    sender=message.sender,
                    recipient=recipient,
                    message_type=message.message_type,
                    payload=message.payload,
                    timestamp=message.timestamp,
                    message_id=message.message_id
                )
                
                success = await self.send_message(broadcast_message)
                results[recipient] = success
                
            except Exception as e:
                logger.error(f"Failed to broadcast to {recipient}: {e}")
                results[recipient] = False
        
        return results
    
    def create_message(self, sender: str, recipient: str, message_type: str, payload: Any) -> Message:
        """
        Create a new message instance.
        
        Args:
            sender: Sender ID
            recipient: Recipient ID
            message_type: Type of message
            payload: Message content
            
        Returns:
            New message instance
        """
        return Message(
            sender=sender,
            recipient=recipient,
            message_type=message_type,
            payload=payload
        )
    
    def validate_message(self, message: Message) -> bool:
        """
        Validate a message according to protocol rules.
        
        Args:
            message: Message to validate
            
        Returns:
            True if message is valid, False otherwise
        """
        try:
            # Check message size
            if len(str(message.payload)) > self.config.max_message_size:
                logger.warning(f"Message size exceeds limit: {len(str(message.payload))} bytes")
                return False
            
            # Check required fields
            if not all([message.sender, message.recipient, message.message_type]):
                logger.warning("Message missing required fields")
                return False
            
            # Check timestamp
            if not message.timestamp:
                logger.warning("Message missing timestamp")
                return False
            
            return True
            
        except Exception as e:
            logger.error(f"Message validation failed: {e}")
            return False
    
    def record_message(self, message: Message, direction: str = "unknown") -> None:
        """
        Record a message in the protocol history.
        
        Args:
            message: Message to record
            direction: Direction of message (in/out/unknown)
        """
        record = {
            "message": message,
            "direction": direction,
            "timestamp": message.timestamp,
            "protocol": self.config.protocol_name
        }
        
        self.message_history.append(record)
        
        # Keep only recent messages to prevent memory issues
        if len(self.message_history) > 1000:
            self.message_history = self.message_history[-500:]
    
    def get_message_history(self, limit: Optional[int] = None) -> List[Dict[str, Any]]:
        """
        Get message history.
        
        Args:
            limit: Maximum number of messages to return
            
        Returns:
            List of message records
        """
        if limit is None:
            return self.message_history.copy()
        
        return self.message_history[-limit:] if limit > 0 else []
    
    def get_connection_status(self) -> Dict[str, bool]:
        """
        Get status of all connections.
        
        Returns:
            Dictionary mapping endpoints to connection status
        """
        return self.connections.copy()
    
    def is_connected(self, endpoint: str) -> bool:
        """
        Check if connected to a specific endpoint.
        
        Args:
            endpoint: Endpoint to check
            
        Returns:
            True if connected, False otherwise
        """
        return self.connections.get(endpoint, False)
    
    async def start(self) -> bool:
        """
        Start the protocol.
        
        Returns:
            True if started successfully, False otherwise
        """
        try:
            self.is_active = True
            logger.info(f"Protocol {self.config.protocol_name} started")
            return True
        except Exception as e:
            logger.error(f"Failed to start protocol: {e}")
            return False
    
    async def stop(self) -> bool:
        """
        Stop the protocol.
        
        Returns:
            True if stopped successfully, False otherwise
        """
        try:
            # Disconnect all connections
            for endpoint in list(self.connections.keys()):
                await self.disconnect(endpoint)
            
            self.is_active = False
            logger.info(f"Protocol {self.config.protocol_name} stopped")
            return True
        except Exception as e:
            logger.error(f"Failed to stop protocol: {e}")
            return False
    
    def get_protocol_info(self) -> Dict[str, Any]:
        """
        Get protocol information and statistics.
        
        Returns:
            Dictionary with protocol information
        """
        return {
            "name": self.config.protocol_name,
            "version": self.config.version,
            "enabled": self.config.enabled,
            "active": self.is_active,
            "connections": len(self.connections),
            "messages_sent": len([m for m in self.message_history if m["direction"] == "out"]),
            "messages_received": len([m for m in self.message_history if m["direction"] == "in"]),
            "total_messages": len(self.message_history)
        }
