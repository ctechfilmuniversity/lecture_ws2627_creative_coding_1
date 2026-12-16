name: inverse
layout: true
class: center, middle, inverse

---

# Creative Coding I

### Jonathan Ho | jonathan.g.ho@filmuniversitaet.de

<br />
#### Film University Babelsberg KONRAD WOLF

---

layout: false

## Last Session

--

- Creative coding: _What do I have available, and what can I do with it beyond the obvious?_

--

- Setup: VS Code, Git and GitHub

--

<br />
> Has everybody pushed their folder to GitHub? 🙋

???
Your folder should now be in `docs/04_submissions` of the class repo. If you're stuck, ask in the first break.

Pull before you start working.

---

## Today

--

- **Emergence** - 10 PRINT

--

- **p5.js** - Drawing with code

--

- **Implementation** - Building 10 PRINT ourselves

--

- **Emergence in the wild** - Reddit's r/place

---

template: inverse

# Emergence

p5.js  
Implementation  
Emergence in the Wild

---

.center[<img src="../02_scripts/img/emergence/ten_print.png" alt="name" style="width:92%;">]

???

- What do we see? Can you find the underlying algorithm? (If you already know it please don't answer)

---

<img src="../02_scripts/img/emergence/ten_print_commodore.png" alt="name" style="width:62%;">

The original BASIC program for the Commodore 64:

```bash
10 PRINT CHR$(205.5+RND(1)); : GOTO 10
```

<!-- ??? BASIC had its own character indices (not ASCII) -->

---

<img src="../02_scripts/img/emergence/ten_print_commodore.png" alt="name" style="width:62%;">

Bash:

```bash
f="╱╲";while :;do print -n ${f[(RANDOM % 2) + 1]};done
```

???
.task[TASK:]

- Runs in zsh, the default shell in the macOS Terminal. Stop it with Ctrl+C.

---

.header[Emergence]

## 10 PRINT

.left-even[
<img src="../02_scripts/img/emergence/ten_print_commodore.png" alt="name" style="width:100%;">

- Considered a phenomenon of creative coding through its simplicity and visual appeal
  ]

--

.right-even[

- There is a dedicated [book](http://10print.org/)
- Representing the history of creative coding
- Author talk on [youtube](https://www.youtube.com/watch?v=34CXQr5OLas)
  ]

???

- Commodore 64, BASIC, 1982. CHR$(205) and CHR$(206) are the ╲ and ╱ characters.
- 205.5 + RND(1) gives 205.5 to 206.5, rounded down to 205 or 206: a coin flip.

---

.header[Emergence]

## 10 PRINT

.left-even[
<img src="../02_scripts/img/emergence/ten_print_commodore.png" alt="name" style="width:100%;">

_How to modify?_

]

???

- E.g. spacing, line weight, probability, other characters, colour.

---

.header[Emergence]

## 10 PRINT

.left-even[
<img src="../02_scripts/img/emergence/ten_print_commodore.png" alt="name" style="width:100%;">

**_Which parameters could we define?_**

]

--

.right-even[

- The spacing and size of the elements
- The probability for an element
  ]

---

.header[Emergence | 10 PRINT | Parametrization]

## The Spacing

<img src="../02_scripts/img/emergence/ten_print_quadratic.png" alt="ten_print_quadratic" style="width:40%;">
<img src="../02_scripts/img/emergence/ten_print_spacing.png" alt="ten_print_spacing" style="width:40%;">

---

.header[Emergence | 10 PRINT | Parametrization]

## The Probability

<img src="../02_scripts/img/emergence/ten_print_quadratic.png" alt="ten_print_quadratic" style="width:40%;">
<img src="../02_scripts/img/emergence/ten_print_prob.png" alt="ten_print_prob" style="width:40%;">

E.g., 90% probability for a backslash

???

- 50% gives the maze. The further from 50%, the more it turns into diagonal stripes.

---

template: inverse

## _What Is Emergence?_

???

- Wikipedia: emergence occurs when an entity is observed to have properties its parts do not have on their own, properties or behaviors which emerge only when the parts interact in a wider whole

---

## Emergence

> In philosophy, systems theory, science, and art, emergence occurs when a complex entity has properties or behaviors that its parts do not have on their own, and emerge only when they interact in a wider whole.

.footnote[[Wikipedia. 2023. [*Emergence*](https://en.wikipedia.org/wiki/Emergence).]]

???

- For instance, the phenomenon of life as studied in biology is an emergent property of chemistry.
- In philosophy: An emergent property of a system, in this context, is one that is not a property of any component of that system, but is still a feature of the system as a whole. Nicolai Hartmann (1882–1950), one of the first modern philosophers to write on emergence, termed this a categorial novum (new category).

---

## Emergence

> In philosophy, systems theory, science, and art, emergence occurs when a complex entity has properties or behaviors that its parts do not have on their own, and emerge only when they interact in a wider whole.

<br >
> The remarkable simplicity of complexity...

.footnote[[Wikipedia. 2023. [*Emergence*](https://en.wikipedia.org/wiki/Emergence). | A. Martin and K. Helmerson. 2014. [*Emergence: the remarkable simplicity of complexity*](https://theconversation.com/emergence-the-remarkable-simplicity-of-complexity-30973). The Conversation.]]

---

.header[Emergence]

## Snowflakes

<img src="../02_scripts/img/emergence/snowflakes_01.jpg" alt="snowflakes_01" style="width:50%;">

.footnote[[Wikipedia. 2023. [*Emergence*](https://en.wikipedia.org/wiki/Emergence).]]

???

- The formation of complex symmetrical and fractal patterns in snowflakes exemplifies emergence in a physical system.
- Water droplets freeze to form ice molecules (also crystals) in the upper reaches of Earth’s atmosphere, which act as aggregates for crystallization. As the crystals grow in size, they gain mass and begin falling through the atmosphere. The differing temperatures and pressures acting on the crystal structure as it falls causes new patterns to emerge systematically that exhibit near-perfect radial symmetry. https://discover.hubpages.com/education/Self-Organization-in-Natural-Systems
- A snowflake is a single ice crystal that has achieved a sufficient size, and may have amalgamated with others, which falls through the Earth's atmosphere as snow.[1][2][3] Each flake nucleates around a tiny particle in supersaturated air masses by attracting supercooled cloud water droplets, which freeze and accrete in crystal form. Complex shapes emerge as the flake moves through differing temperature and humidity zones in the atmosphere, such that individual snowflakes differ in detail from one another, but may be categorized in eight broad classifications and at least 80 individual variants. The main constituent shapes for ice crystals, from which combinations may occur, are needle, column, plate, and rime. Snow appears white in color despite being made of clear ice. This is due to diffuse reflection of the whole spectrum of light by the small crystal facets of the snowflakes.[4]

---

.header[Emergence]

<img src="../02_scripts/img/emergence/snowflakes_02.jpg" alt="snowflakes_02" style="width:62%;">  
.caption[An early classification of snowflakes by Israel Perkins Warren.]

.footnote[[Wikipedia. 2023. [*Snowflake*](https://en.wikipedia.org/wiki/Snowflake).]]

---

.header[Emergence]

## Termites

<img src="../02_scripts/img/emergence/termite_01.jpg" alt="termite_01" style="width:28%;">

.footnote[[Wikipedia. 2023. [*Emergence*](https://en.wikipedia.org/wiki/Emergence).]]

???

- A termite "cathedral" mound produced by a termite colony offers a classic example of emergence in nature.

---

.header[Emergence]

## Birds

<img src="../02_scripts/img/emergence/flock_birds_01.jpg" alt="flock_birds_01" style="width:58%;">

.footnote[[B. Yirka. 2015. [*Researchers use wave theories to understand flocks of birds*](https://www.sott.net/article/297335-Researchers-use-wave-theories-to-understand-flocks-of-birds). Sign of the times.]]

???

- Murmuration: each bird only reacts to a few neighbours, there is no leader.
- Craig Reynolds' Boids (1987) simulate this with three rules: separation, alignment, cohesion.

---

template: inverse

## _What Does Emergence Mean in the Context of Creative Coding?_

???

- Simple rules + many repetitions + some randomness → results you didn't plan.
- We design the rules, not the result.

---

.header[Emergence]

## Further Looking

- [10 PRINT, explained step by step ⬀](https://kosalab.dev/posts/10-print)
- [Video: 10 PRINT ⬀](https://www.youtube.com/watch?v=6b6iOMnAa-k)
- [10 PRINT, the book ⬀](http://10print.org/)

---

.center[<img src="../02_scripts/img/emergence/ten_print.png" alt="name" style="width:92%;">]

???

[Generative Art - Generative Art Summer School at School of Architecture, Southeast University, 2019](https://www.youtube.com/watch?v=qtPi0JvmWbs)

---

.header[Emergence]

## Implementation

<img src="../02_scripts/img/emergence/ten_print_commodore.png" alt="name" style="width:45%;">

_What do we need to implement a visual pattern such as the 10 PRINT pattern?_

--

→ Graphical output

???

p5.js 🥳

- whenever I say Processing in the following, the term is pretty much interchangeable with p5

---

template: inverse

Emergence ✓

# p5.js

Implementation  
Emergence in the Wild

---

## Processing & p5.js

~~What are Processing & p5?~~

???

- More on Processing & p5 in the next session.

--

> Let's dive right into it...

---

.header[p5.js]

## Editor

--
p5 comes with a programming environment the [p5.js Editor](https://editor.p5js.org/):

<br >

[<img src="../02_scripts/img/p5/p5_editor.png" alt="p5_editor" style="width:45%;">](https://editor.p5js.org/)

???

- The environment enables you to write and to execute code
- For this week, we are going to do all coding in the online editor
- This is where you’ll be writing your code. Similar to how Microsoft Word and Google Docs help you edit text, code editors like this help you write code. The p5.js editor includes some handy features like syntax highlighting (coloring the text) to make it easier to read your code, and a play button (the triangular button in the upper-left corner) to make it easier to run your code. https://happycoding.io/tutorials/p5js/welcome-to-coding

- Normally, you would need to some installation and setup steps before you can do any coding.

https://editor.p5js.org

In the editor:

- The environment
- Working with sketches
- Errors
- Saving
- Sharing

---

## p5.js

<iframe src="https://editor.p5js.org/legie/full/LyTHREIeS" width="1020" height="520" ></iframe>

???


.task[TASK: take our background, change number of circles]

---

template: inverse

### p5.js

# The System Loop

---

.header[p5.js]

## System Loop

.left-even[

```javascript
function setup() {

    [HERE YOU WRITE YOUR CODE]
}

function draw() {

    [HERE YOU WRITE YOUR CODE]
}
```

]

???

- In p5 a sketch **must** include the following base structure:

---

.header[p5.js]

## System Loop

.left-even[

```javascript
function setup() {

    [HERE YOU WRITE YOUR CODE]
}

function draw() {

    [HERE YOU WRITE YOUR CODE]
}
```

]

.right-even[
`setup()`

- Executed once when the program is started
]

--

.right-even[
`draw()`

- Executed as soon as setup() is done
- Executed again and again until the execution is stopped
- By default 60 frames in a second
  ]

???

- You have to accept the structure as given from the p5 gods for now. You must not change it and use it exactly as is, with all words and parenthesis.

---

.header[p5.js]

## System Loop

.left-even[

```javascript
function setup() {

    [HERE YOU WRITE YOUR CODE]
}

function draw() {

    [HERE YOU WRITE YOUR CODE]
}
```

]

.right-even[

> Use this structure in every sketch!  
> ]

---

template: inverse

### p5.js

# Drawing

---

.header[p5.js | Drawing]

## Create Canvas

.left-even[

```javascript
function setup() {
  createCanvas(100, 100);
}

function draw() {}
```

]

???

- The values change the size of the canvas.
- You can use the variables `windowWidth` and `windowHeight` for automatically detecting the current size of the display window.

- For being able to display something, you have to create a canvas. You must do that inside the {} of `setup()`:

--
.right-even[

<img src="../02_scripts/img/p5/ch01_10.png" alt="name" style="width:65%;">

]

???

- The canvas is a grid of small rectangles that combined make up the image. These rectangles are called pixel (picture element). To create an image you have to assign a color to each pixel.

Thankfully, p5 give us many convenient drawing functions so that we don't have to color each pixel individually.

---

.header[p5.js | Drawing | Canvas]

## Coordinate (x,y)

.center[<img src="../02_scripts/img/p5/ch01_12.png" alt="name" style="width:40%;">]

???

- A point on the canvas is identified by a (x, y) coordinate based on the following coordinate system

---

.header[p5.js | Drawing | Canvas]

## Coordinate (x,y)

> Where is the following point drawn?

.left-even[

```js
function setup() {
  createCanvas(300, 300);
}

function draw() {
  point(100, 200);
}
```

]

.right-even[

<img src="../02_scripts/img/p5/ch01_12.png" alt="name" style="width:75%;">

]

???

- 100 px from the left, 200 px from the top. y grows downwards.
- The point is only 1 px. With strokeWeight(10) it's easier to see.

---

.header[p5.js | Drawing]

## Drawing Function Calls

<script type="text/p5" data-p5-version="1.6.0" data-height="400" data-preview-width="400" >
function setup() {

    createCanvas(300, 300);
}

function draw() {

    ellipse(110, 250, 200, 50);
}
</script>

---

.header[p5.js | Drawing]

## Drawing Function Calls

A typical drawing function call could look for example as follows:

<br >

![ch01_13](../02_scripts/img/p5/ch01_13.png)

???

- The order of the parameters is fixed and must be followed!

---

.header[p5.js | Drawing]

## Triangle

.left-even[

```js
triangle(x1, y1, x2, y2, x3, y3);
```

Arguments:

1. corner `(x1, y1)`
2. corner `(x2, y2)`
3. corner `(x3, y3)`
   ]
   .right-even[
   <img src="../02_scripts/img/p5/ch01_15.png" alt="ch01_15" style="width:110%;">
   ]

???
.header[p5.js | Drawing]

## Triangle

<script type="text/p5" data-p5-version="1.6.0" data-height="400" data-preview-width="400" >
function setup() {

    createCanvas(300, 300);
}

function draw() {

    triangle(50, 50, 250, 250, 50, 250);
}
</script>

---

.header[p5.js | Drawing]

## 2D Primitives

.left-even[

- `arc()`
- `ellipse()`
- `circle()`
- `line()`
- `point()`
- `quad()`
- `rect()`
- `square()`
- `triangle()`
  ]
  .right-even[
- Polygons
- Images, Videos
- etc.
  ]

---

.header[p5.js | Drawing]

## Colors

- RGBA and HSB

---

.header[p5.js | Drawing | Colors]

## RGB

.left-even[

- The default
- red, green, blue, alpha
- 0 … 255
  - 0 = no color, 255 = full saturation
  ]

.right-even[
![ch01_19](../02_scripts/img/p5/ch01_19.jpg).imgref[[tutsplus](http://cdn.tutsplus.com/active/uploads/legacy/tuts/076_rgbShift/Tutorial/1.jpg)]
]

???

- 1 byte = 8 bits = 2^8 = 256 values
- `0,0,0` is black, `255, 255, 255` white

---

.header[p5.js | Drawing | Colors]

## RGB

.left-even[

- The default
- red, green, blue, alpha
- 0 … 255
  - 0 = no color, 255 = full saturation
- Alpha is optional
  - 0 = fully transparent, 255 = fully opaque
  ]

.right-even[
![ch01_19](../02_scripts/img/p5/ch01_19.jpg)![ch01_20](../02_scripts/img/p5/ch01_20.png).imgref[[tutsplus](http://cdn.tutsplus.com/active/uploads/legacy/tuts/076_rgbShift/Tutorial/1.jpg)]
]

???

- 1 byte = 8 bits = 2^8 = 256 values
- `0,0,0` is black, `255, 255, 255` white

---

.header[p5.js | Drawing]

## Color Function Calls

Setting the background color:

```js
background(r, g, b);
```

--

Changing attributes of the drawing commands:

```js
fill(r, g, b);
stroke(r, g, b);
strokeWeight(w);
```

???

```js
function setup() {
  createCanvas(300, 300);
}

function draw() {
  background(0, 255, 0);

  fill(0, 0, 255);
  stroke(255, 0, 0);
  strokeWeight(5);

  circle(150, 150, 150);
}
```

--

```js
noFill();
noStroke();
```

???

function setup() {
createCanvas(300, 400);
// Background color of the canvas
background(0, 0, 0);
}

function draw() {
// Rectangle left
fill(0, 0, 255);
noStroke();
rect(10, 10, 150, 200);

    // Ellipse
    fill(255, 0, 0);
    stroke(255, 255, 255);
    strokeWeight(10);
    ellipse(150, 150, 150, 200);

    // Rectangle right
    fill(255,168,233);
    strokeWeight(20);
    rect(150, 150, 120, 200);

}

---

.header[p5.js | Drawing | Colors]

## Example

[.center[<img src="../02_scripts/img/p5/ex_drawing_01.png" alt="ex_drawing_01" style="width:100%;">]](https://editor.p5js.org/legie/sketches/1evI31ovv)

???

https://editor.p5js.org/legie/sketches/1evI31ovv

```
function setup() {
    createCanvas(300, 400);
    // Background color of the canvas
    background(255, 200, 10);
}

function draw() {
    // Ellipse
    fill(255, 150, 0);
    noStroke();
    ellipse(150, 240, 200, 200);

    // Rectangle ground
    fill(255, 255, 0);
    rect(0, 250, 500, 250);
}
```

Rainbow: https://editor.p5js.org/legie/sketches/oLR_BdLGu

---

.header[p5.js | Drawing]

## Colors

- HSB has many benefits...

--

```js
colorMode(HSB);
```

[.center[<img src="../02_scripts/img/p5/hsb_01.png" alt="name" style="width:50%;"> ⬀]](https://editor.p5js.org/legie/sketches/D1R-Owv47)

???

- HSB: hue 0–360, saturation and brightness 0–100.
- Changing only the hue gives colour ranges that fit together.

---

template:inverse

## _How is one supposed to remember this?_

---

.header[The Reference]

## Getting Help 🚒

Look it up in the reference: https://p5js.org/reference/

- The reference is like a dictionary of the programming language.
- Learning to work with the reference is as important as learning the programming syntax.
- I recommend to bookmark this page as you will come back to is many, many times.

???

- Try it: search the reference for line().

---

.header[Emergence]

## Implementation

<img src="../02_scripts/img/emergence/ten_print_commodore.png" alt="name" style="width:45%;">

_What do we need to implement a visual pattern such as the 10 PRINT pattern?_

--

## p5.js 🥳

---

.header[Emergence]

## Implementation

.left-even[<img src="../02_scripts/img/emergence/ten_print_commodore.png" alt="name" style="width:105%;">]

.right-even[

Algorithm

- Go row by row
- Place a `/` or a `\`...
- ...randomly
  ]

---

.header[Emergence]

## Implementation

.left-even[<img src="../02_scripts/img/emergence/ten_print_commodore.png" alt="name" style="width:105%;">]

.right-even[

Algorithm

- Go row by row?
- Place a `/` or a `\` ✓
- Randomly?
  ]

---

.header[Emergence | Implementation | 10 PRINT]

## Place a `/` or a `\`

```js
// https://editor.p5js.org/legie/sketches/vyn6r7pxG
line(x, y, x + SPACING, y + SPACING);
// OR
line(x, y + SPACING, x + SPACING, y);
```

--

.center[<img src="../02_scripts/img/emergence/10print_slash_01.png" alt="name" style="width:65%;">]

???

- x, y is the top-left corner of the cell.
- \\ goes top-left to bottom-right, / goes bottom-left to top-right.

---

.header[Emergence | Implementation | 10 PRINT]

## Go Row by Row

<img src="../02_scripts/img/p5/ch05_04.png" alt="name" style="width:42%;">

--

> Repeatedly place a circle...

---

.header[Emergence | Implementation | 10 PRINT]

## Repeatedly Do...

```js
for (let i = 0; i < numberOfTimes; i++) {
  // code
}
```

???

- You can chose any variable name as iterator
  - `i` as short for iterator is just typical
- You can chose any start value
  - Most times it will be `0` though
- You can chose any end value `numberOfTimes`
  - This can be a direct value or a variable
- `i++` is a shortcut for `i=i+1` and represents the step size, meaning how the value of the iterator changes from iteration to iteration
  - You can chose any step size you want, e.g. `i+=12`

---

.header[Emergence | Implementation | 10 PRINT]

## Repeatedly Do...

```js
for (let i = 0; i < numberOfTimes; i++) {
  // code
}
```

```js
for (let i = 0; i < 3; i++) {
  print("wow");
}
```

???

.task[TASK: Show: https://editor.p5js.org/legie/sketches/98D_XyBFp]

_On a Side Note..._

What is the scope of the iteration variable?

The scope is **local** within the loop code block, meaning it is only visible inside the loop:

```js
// Pseudo Code

for (let i = 0; i < numberOfTimes; i++) {
  // i only exists here
}
print(i); //gives an error
```

---

.header[Emergence | Implementation | 10 PRINT]

## Go Row by Row

<img src="../02_scripts/img/p5/ch05_04.png" alt="name" style="width:45%;">

--

→ 2D Loops

???

As we are working on a 2D canvas in x and y, often times a 2D loop is used to fill a space, for example the canvas. You can imagine this as the filling of a grid.

---

.header[Emergence | Implementation | 10 PRINT]

## 2D Loops

**For every row, look at every element…**

--

![ch01_05](../02_scripts/img/p5/ch05_05.png)

???

- Outer loop = rows (y), inner loop = columns (x).

---

.header[Emergence | Implementation | 10 PRINT]

## 2D Loops

**For every row, look at every element…**

![ch01_06](../02_scripts/img/p5/ch05_06.png)

---

.header[Emergence | Implementation | 10 PRINT]

## 2D Loops

**For every row, look at every element…**

![ch01_07](../02_scripts/img/p5/ch05_07.png)

---

.header[Emergence | Implementation | 10 PRINT]

## 2D Loops

**For every row, look at every element…**

![ch01_08](../02_scripts/img/p5/ch05_08.png)

---

.header[Emergence | Implementation | 10 PRINT]

## 2D Loops

**For every row, look at every element…**

![ch01_09](../02_scripts/img/p5/ch05_09.png)

---

.header[Emergence | Implementation | 10 PRINT]

## 2D Loops

For implementing this, we **nest** two loop as follows

```js
// Pseudo Code

For every row {
    For every column {

    }
}
```

???

.task[TASK: https://editor.p5js.org/legie/sketches/Me8yU-bYb]

- Change to circles
- Interactive: https://editor.p5js.org/legie/sketches/0n3f4l4LX
- Smilies: https://editor.p5js.org/legie/sketches/_5AIeq1cu

---

.header[Emergence]

## Implementation

.left-even[<img src="../02_scripts/img/emergence/ten_print_commodore.png" alt="name" style="width:105%;">]

.right-even[

Algorithm

- Go row by row **✓**
- Place a `/` or a `\` **✓**
- Randomly?
  ]

???
.task[TASK: https://editor.p5js.org/legie/sketches/lc865kPIt]

---

.header[Emergence | Implementation | 10 PRINT]

## 50-50 Decision Maker?

--

- `random(1);` → gives random numbers between 0..0.99
- `let probability = 0.5;`

--

```js
let probability = 0.5;

if (random(1) < probability) {
  //all random numbers between 0..0.49
  //...
} else {
  //all random numbers between 0.5..0.99
  //...
}
```

???

- random(1) returns 0 up to, but not including, 1.

---

.header[Emergence]

## Implementation

.left-even[<img src="../02_scripts/img/emergence/ten_print_commodore.png" alt="name" style="width:105%;">]

.right-even[

Algorithm

- Go row by row **✓**
- Place a `/` or a `\` **✓**
- Randomly **✓**
  ]

---

```javascript
// https://editor.p5js.org/legie/sketches/VDfxWIEAL

function draw() {
  // Go row by row
  for (let y = 0; y < height; y += SPACING) {
    for (let x = 0; x < width; x += SPACING) {
      // Switch which "character"
      if (random(1) < PROBABILITY) {
        line(x, y, x + SPACING, y + SPACING);
      } else {
        line(x, y + SPACING, x + SPACING, y);
      }
    }
  }
  noLoop(); // draw the pattern only once
}
```

???

.task[TASK: https://editor.p5js.org/legie/sketches/VDfxWIEAL]
- SPACING and PROBABILITY are defined at the top of the full sketch.
- noLoop(): draw() otherwise repeats 60x per second and draws new lines on top, until it's a grey crosshatch.

---

.header[Emergence | Implementation]

.center[<img src="../02_scripts/img/emergence/ten_print_p5.jpg" alt="ten_print_p5" style="width:55%;">]

???

- What would you change first? A good warm-up for Task 01.05.

---

template:inverse

Emergence ✓  
p5.js ✓  
Implementation ✓

# Emergence in the Wild

---

layout: false


.header[Emergence in the Wild]

## Reddit's r/place

--

.left-even[

> There is an empty canvas. You may place a tile upon it, but you must wait to place another. Individually you can create something. Together you can create something more.

.footnote[[J. Ho. 2022. *Our Place: On the Emergence of Visual Artifacts in Collaborative Art in Reddit's r/place*. Academic Conference Simulation at FUB 2022.]]
]

--
.right-even[<img src="../02_scripts/img/emergence/rplace_02.png" alt="rplace_02" style="width:75%;">]

???

- We saw r/place in week 1. The focus here is instructions vs. emergence.

---

.header[Emergence in the Wild]

## Reddit's r/place

> The communal co-creation of an artistic artifact.

.footnote[[J. Ho. 2022. *Our Place: On the Emergence of Visual Artifacts in Collaborative Art in Reddit's r/place*. Academic Conference Simulation at FUB 2022.]]

--

- 72-hour social experiment, 2017 & 2022

--

- 1000 × 1000 pixel canvas

--

- Set the color of a single pixel, every 5 to 20 minutes

???
In 2017: 16.4 million tiles placed, 128k hourly participants at peak.
In 2022: 160 million tiles, 1.7 million participants per hour at peak.

---

.header[Emergence in the Wild]

## Reddit's r/place

<video controls autoplay width="450">
  <source src="../02_scripts/img/emergence/r_place_2017_trimmed.mp4" type="video/mp4" />
</video>

.footnote[[J. Ho. 2022. *Our Place: On the Emergence of Visual Artifacts in Collaborative Art in Reddit's r/place*. Academic Conference Simulation at FUB 2022.]]

---

.header[Emergence in the Wild]

## Reddit's r/place

- Users had to collaborate to create larger artifacts
  - Subreddits, interest-based subforums on Reddit
  - Discord channels

--

- On-going battles and coalition-forming regarding space

.footnote[[J. Ho. 2022. *Our Place: On the Emergence of Visual Artifacts in Collaborative Art in Reddit's r/place*. Academic Conference Simulation at FUB 2022.]]

???
More than a hundred subreddits and Discord servers were involved.
Nobody could create a large image alone — groups had to organise and negotiate.

---

.header[Emergence in the Wild]

## Reddit's r/place

<img src="../02_scripts/img/emergence/rplace_04.png" alt="rplace_04" style="width:22%;">
<img src="../02_scripts/img/emergence/rplace_05.png" alt="rplace_05" style="width:22%;">
<img src="../02_scripts/img/emergence/rplace_03.png" alt="rplace_03" style="width:50%;">

.footnote[[J. Ho. 2022. *Our Place: On the Emergence of Visual Artifacts in Collaborative Art in Reddit's r/place*. Academic Conference Simulation at FUB 2022.]]

???
A Spanish streamer directed his viewers to "attack" an area.
Later, after a donation, the attack was called off.
Shows how external platforms and incentives can reshape emergent artwork.

---

.header[Emergence in the Wild]

## Reddit's r/place

> What were the driving forces behind the creation of coherent artworks?

.footnote[[K.T. Litherland and A. I. Mørch. 2021. [*Instruction vs. emergence on r/place*](https://linkinghub.elsevier.com/retrieve/pii/S0747563221001680). Computers in Human Behavior.]]

--

<br/>

### Instructions (top down) vs. Emergence (bottom up)

???
Academic research distinguishes between "instruction" (explicit plans) and "emergence" (structure from local decisions).
This is relevant to our own creative coding practice.

---

<img src="../02_scripts/img/emergence/rplace_06.png" alt="rplace_06" style="width:85%;">

.footnote[[K.T. Litherland and A. I. Mørch. 2021. [*Instruction vs. emergence on r/place*](https://linkinghub.elsevier.com/retrieve/pii/S0747563221001680). Computers in Human Behavior.]]

???

- Top down: communities planned and coordinated (instructions).
- Bottom up: single pixels placed by individuals (emergence).
- Both together made the artworks. This leads into Thursday's topic: instructions.

---

template:inverse

## Creative Coding: Practical Approaches

---

layout: false

.header[Creative Coding]

## Practical Approaches

--

- Algorithms to create graphics and audio

--

→ TBAG, Procedural Generation and Simulation

---

.header[Creative Coding]

## Practical Approaches

- Algorithms to create graphics and audio
- Smart, meaningful or unusual data sources

--

- Images, video, audio
- Camera and microphone
- Online resources such as Twitter, Instagram and ChatGPT
- Mobile devices as sensors
- ...

---

.header[Creative Coding]

## Practical Approaches

- Algorithms to create graphics and audio
- Smart, meaningful or unusual data sources
- Diverse output formats

--

- Web
- From large-scale such as buildings to small-scale such as smart watches
- Multi-screen setups for example with mobile devices
- ...

---

## Session

.left-even[

- Emergence ✓
- p5.js ✓
- Implementation ✓
- Emergence in the wild ✓

<br />

[Assignment 01 ↗︎](../01_sessions/01_emergence/README.md)  
Due **Tue 12.01.**, end of day

]

.right-even[

<br/><br/><br/>

# 🤯

]

???

- Submission through the class repo, pushed by the deadline.

---

## Homework

--

- Complete **Assignment 01**: [01_emergence/README.md](../01_sessions/01_emergence/README.md)

--

- Commit and push your work as you go, not only at the deadline

--

- Make sure **Live Server** is installed in VS Code for next week

???

- Live Server is needed for the local web setup on Thu 17.12.

---

## Next Session

--

> What is it that we are doing...?

➝ Algorithmic Thinking

--

> And with what anyways...?

➝ Languages & Environments

--

> And are we online yet...?

➝ html, css, js, webserver

???

- Tomorrow, Thu 17.12.

---

template: inverse

# The End

‍🎨 💥 💻
