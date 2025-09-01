"""
Logging utilities for the Agentic AI Project.
"""

import sys
from pathlib import Path
from loguru import logger
from typing import Optional, Dict, Any


def setup_logger(
    log_level: str = "INFO",
    log_file: Optional[str] = None,
    log_format: Optional[str] = None,
    max_file_size: str = "10 MB",
    backup_count: int = 5
) -> None:
    """
    Setup and configure the logger for the application.
    
    Args:
        log_level: Logging level (DEBUG, INFO, WARNING, ERROR, CRITICAL)
        log_file: Path to log file (optional)
        log_format: Custom log format (optional)
        max_file_size: Maximum log file size before rotation
        backup_count: Number of backup log files to keep
    """
    # Remove default handler
    logger.remove()
    
    # Default log format
    if log_format is None:
        log_format = (
            "<green>{time:YYYY-MM-DD HH:mm:ss}</green> | "
            "<level>{level: <8}</level> | "
            "<cyan>{name}</cyan>:<cyan>{function}</cyan>:<cyan>{line}</cyan> | "
            "<level>{message}</level>"
        )
    
    # Add console handler
    logger.add(
        sys.stderr,
        format=log_format,
        level=log_level,
        colorize=True
    )
    
    # Add file handler if specified
    if log_file:
        log_path = Path(log_file)
        log_path.parent.mkdir(parents=True, exist_ok=True)
        
        logger.add(
            log_file,
            format=log_format,
            level=log_level,
            rotation=max_file_size,
            retention=backup_count,
            compression="zip"
        )
    
    logger.info(f"Logger configured with level: {log_level}")


def get_logger(name: str) -> "logger":
    """
    Get a logger instance with the specified name.
    
    Args:
        name: Logger name (usually __name__)
        
    Returns:
        Logger instance
    """
    return logger.bind(name=name)


def configure_logger_from_config(config: Dict[str, Any]) -> None:
    """
    Configure logger from configuration dictionary.
    
    Args:
        config: Configuration dictionary with logging settings
    """
    logging_config = config.get("logging", {})
    
    setup_logger(
        log_level=logging_config.get("level", "INFO"),
        log_file=logging_config.get("file"),
        log_format=logging_config.get("format"),
        max_file_size=logging_config.get("max_file_size", "10 MB"),
        backup_count=logging_config.get("backup_count", 5)
    )


# Convenience function for quick setup
def quick_setup_logger() -> None:
    """Quick setup with default configuration."""
    setup_logger()
