#!/usr/bin/env python3
"""Generate a folder tree structure"""

import os
from pathlib import Path

def generate_tree(directory, prefix="", max_depth=5, current_depth=0, exclude_dirs=None):
    if exclude_dirs is None:
        exclude_dirs = {'.git', 'node_modules', '__pycache__', '.DS_Store'}
    
    if current_depth >= max_depth:
        return
    
    try:
        items = sorted(Path(directory).iterdir(), key=lambda x: (x.is_file(), x.name.lower()))
        items = [i for i in items if i.name not in exclude_dirs and not i.name.startswith('.')]
        
        for i, item in enumerate(items):
            is_last = i == len(items) - 1
            current_prefix = "└── " if is_last else "├── "
            print(f"{prefix}{current_prefix}{item.name}")
            
            if item.is_dir():
                extension = "    " if is_last else "│   "
                generate_tree(item, prefix + extension, max_depth, current_depth + 1, exclude_dirs)
    except PermissionError:
        pass

if __name__ == "__main__":
    base_dir = Path("/Users/sahilkumarsharma/Desktop/EcoRoute2_Rebuilt")
    print("EcoRoute2_Rebuilt/")
    generate_tree(base_dir, max_depth=6)

