# TypedDict example
# TypedDict is used to define a dictionary type with specific key types
from typing import TypedDict


class User(TypedDict):
    name: str  # Name must be a string
    age: int   # Age must be an integer
    email: str # Email must be a string


user: User = {"name": "John", "age": "nn", "email": "john@example.com"}
print(user)


# Union type example
# Union allows a variable to accept multiple types
from typing import Union


def square(x: Union[int, float]) -> Union[int, float]:
    return x * x


print(square(2))    # Works with integer
print(square(2.5))  # Works with float


# Optional type example 
# Optional is used when a value can be None
from typing import Optional

def nice_message(message: Optional[str]) -> str:
    if message is None:
        return "No message"
    return message


print(nice_message("Hello"))  # Prints "Hello"
print(nice_message(None))     # Prints "No message"


# Any type example
# Any accepts any type of value
from typing import Any

def print_anything(x: Any):
    print(x)


print_anything("Hello")  # String
print_anything(123)      # Integer
print_anything(True)     # Boolean
print_anything(None)     # None


# Lambda function examples
# Lambda functions are small anonymous functions

# Simple lambda function for squaring numbers
sqaure = lambda x:x*x
square(19)

# List of numbers to square
nums = [1,2,3,4,5]

# Using map with lambda to square all numbers in the list
squared = list(map(lambda x: x*x, nums))

print(squared)  # Prints squared numbers
