# Creative Coding I - Examples

This folder contains hands-on p5.js and three.js examples that accompany Sessions 02 (Instruction), 03 (Space) and 04 (Asynchronism) of the Creative Coding I course.

## How to Run These Examples

### p5.js Examples (01-13, 15-18) and 21_threejs_grid

Run them with a local server:

1. Open the `05_examples` folder in Visual Studio Code
2. Install the "Live Server" extension if you haven't already
3. Click "Go Live" in the bottom right corner
4. Navigate to any example folder and open `index.html`

Don't double-click `index.html`. The browser then opens it via `file://`, where loading images, fonts or data fails, and `21_threejs_grid` does not run at all (modules need a server). The browser's address bar should show `localhost:...`, not `file://...`.

### three.js Examples (14, 19, 20)

These examples require Node.js and npm:

1. Navigate to the example folder in terminal: `cd 14_threejs_basics` (or `19_gui_controls` or `20_loading_models`)
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open the URL shown in the terminal (usually `http://localhost:5173`)

---

## Session 02: Instruction - Examples

These examples cover fundamental programming concepts:

### 01_basic_setup

**Concepts:** Canvas creation, basic shapes, fill, stroke  
The foundation of every p5.js sketch. Learn how to create a canvas and draw basic shapes.

### 02_variables

**Concepts:** Variables, built-in variables (width, height, mouseX, mouseY)  
Store and reuse values to make your code flexible.

### 03_for_loops

**Concepts:** For loop syntax, repetition, patterns  
Repeat code multiple times - essential for creating patterns!

### 04_grid_pattern

**Concepts:** Nested loops, 2D grids, row/column indexing  
Create grids by putting one loop inside another.

### 05_conditionals_modulo

**Concepts:** if/else statements, comparison operators, modulo (%)  
Make decisions in your code. The modulo operator returns the remainder of division.

### 06_checkerboard

**Concepts:** Algorithm design, pattern recognition  
The classic algorithmic thinking example! Create a checkerboard using `(row + col) % 2`.

### 07_random

**Concepts:** random() function, controlled randomness  
Add variation and unpredictability. Click to regenerate!

### 08_color

**Concepts:** RGB and HSB color modes, alpha transparency  
Master color manipulation. HSB mode makes working with colors more intuitive.

### 09_mouse_interaction

**Concepts:** Mouse variables, event functions, creating tools  
Make your sketches respond to user input. This example creates a simple drawing tool!

### 10_animation_lines

**Concepts:** The draw() loop, animation, boundary detection, state  
Based on the slides' "Lines" algorithm example. Watch how simple rules create beautiful patterns.

---

## Session 03: Space - Examples

These examples introduce 3D graphics:

### 11_3d_basics

**Concepts:** WEBGL mode, 3D primitives, transformations, lighting  
Introduction to 3D in p5.js. Learn about boxes, spheres, cylinders, and how to position them.

### 12_geometric_scene

**Concepts:** 3D composition, algorithmic art, Mondrian/Kandinsky inspiration  
A complete 3D scene demonstrating how to combine everything you've learned. Press R to regenerate!

### 13_debugging_basics

**Concepts:** Debugging techniques, console logging, error handling  
Learn how to find and fix bugs in your code.

### 14_threejs_basics

**Concepts:** three.js setup, Scene/Camera/Renderer, npm, vite  
Introduction to three.js. Requires `npm install` and `npm run dev`.

### 21_threejs_grid

**Concepts:** three.js via CDN and import map, nested loops in 3D, modulo, sine animation, OrbitControls  
The grid and checkerboard in 3D. No Node.js needed, run it with Live Server.

---

## Session 04: Asynchronism - Examples

These examples cover advanced JavaScript concepts and three.js features:

### 15_callbacks

**Concepts:** Callback functions, event handlers, named vs anonymous functions  
Functions passed as arguments to other functions. Essential for interactivity!

### 16_higher_order_functions

**Concepts:** map(), filter(), reduce(), array transformations  
The "Big Three" array methods. Transform, filter, and combine data efficiently.

### 17_arrow_functions

**Concepts:** Arrow function syntax (ES6), compact function notation  
Modern JavaScript syntax: `x => x * 2` instead of `function(x) { return x * 2; }`

### 18_async_callbacks

**Concepts:** Asynchronous programming, setTimeout(), loadImage(), non-blocking code  
Code that doesn't execute immediately. Essential for loading resources and handling events.

### 19_gui_controls

**Concepts:** lil-gui, debug interfaces, params object pattern, onChange callbacks  
Create interactive controls for tweaking your three.js scenes in real-time. Requires `npm install` and `npm run dev`.

### 20_loading_models

**Concepts:** GLTFLoader, asynchronous model loading, AnimationMixer, callbacks  
Load external 3D models (glTF format) into your three.js scenes. Requires `npm install` and `npm run dev`.

---

## Progressive Learning Path

For beginners, work through the examples in order:

```
01_basic_setup → 02_variables → 03_for_loops → 04_grid_pattern
       ↓
05_conditionals_modulo → 06_checkerboard → 07_random
       ↓
08_color → 09_mouse_interaction → 10_animation_lines
       ↓
11_3d_basics → 12_geometric_scene → 13_debugging_basics
       ↓
21_threejs_grid (Live Server, no npm)
       ↓
14_threejs_basics (requires npm setup)
       ↓
15_callbacks → 16_higher_order_functions → 17_arrow_functions
       ↓
18_async_callbacks
       ↓
19_gui_controls → 20_loading_models (both require npm setup)
```

## Tips for Learning

1. **Read the comments** - Each sketch is heavily commented to explain what's happening
2. **Modify values** - Change numbers and see what happens
3. **Break things** - Comment out lines to understand their purpose
4. **Combine ideas** - Try mixing concepts from different examples
5. **Check the console** - Press F12 (Mac: ⌥⌘I) in your browser to see any error messages

## Resources

### p5.js
- [p5.js Reference](https://p5js.org/reference/) - Documentation for all p5 functions
- [p5.js Examples](https://p5js.org/examples/) - Official examples
- [The Coding Train](https://thecodingtrain.com/) - Video tutorials by Daniel Shiffman
- [OpenProcessing](https://openprocessing.org/) - Community sketches for inspiration

### JavaScript
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) - Comprehensive JavaScript reference
- [Eloquent JavaScript](https://eloquentjavascript.net/) - Free online book
- [JavaScript.info](https://javascript.info/) - Modern JavaScript tutorial

### three.js
- [three.js Documentation](https://threejs.org/docs/) - Official documentation
- [three.js Examples](https://threejs.org/examples/) - Official examples
- [lil-gui Documentation](https://lil-gui.georgealways.com/) - GUI library documentation
- [glTF Sample Models](https://github.com/KhronosGroup/glTF-Sample-Models) - Free 3D models for testing

---

Happy Coding! 🎨✨
