{
  /*
    "paths": {
      "@/*": ["./src/*"]
    }
      
  The Problem: "Relative Path Hell"
Issue: Importing from deep subdirectories leads to messy paths (e.g., ../../../components/Button).

Risk: Fragile code; moving files requires manually updating complex "dot-dot-slash" strings.

The Solution: Alias Mapping
Instead of relative paths, use a Path Alias to map a symbol to a directory.

Alias (@/*): The shorthand symbol.

Target (./src/*): The actual folder location.

Result:
import { Button } from "@/components/Button";

Key Benefits
Cleaner Imports: Eliminates "folder maze" clutter.

Easier Refactoring: Moving files won't break imports as long as they stay within src.

Predictability: The @ symbol always points to the project root.  




*/
}
