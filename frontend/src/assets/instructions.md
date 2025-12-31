# How to use the compiler

Type valid C code in the textbox and press run to see the results! Please note that not all C language features are supported yet and so you may see some strange errors if you attempt to use a feature which is not supported.

For now, your program will have to return your result from the main() function. However, since exit codes can only be between 0-255, if your result is not within this range you may see a truncated/incorrect output.

## Supported features

- An int main() function which returns an integer value
- Integer variables, including declaration, definition, and assignment
- Basic arithmetic operations (+, -, *)

## Planned features (not implemented yet)

- More arithmetic operations and parenthesis
- Bitwise and logical operators
- Control flow (if, else, while, etc.)
- Comments

## Example usage

Feel free to copy these into the editor or modify them.

### Example 1

```c
    int main() {
        int a = 6;
        int b = 7;
        int temp;

        temp = a;
        a = b;
        b = temp;

        return a;
    }
```

### Example 2

```c
    int main() {
        int num1 = 2;
        int num2 = 6;
        int num3 = 7;

        return num1 * num2 - num3 + num1;
    }
```