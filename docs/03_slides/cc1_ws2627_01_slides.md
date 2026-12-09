name: inverse
layout: true
class: center, middle, inverse

---

class: title-slide
background-image: url(imgs/Title.jpg)

???
Hey everyone, welcome to Creative Coding I - my name is Jonathan, and I'll be your instructor for the course.

Today, we'll go over the course overview, a bit about what Creative Coding is, and we will set up the tools you need for the whole semester: VS Code, Git and GitHub.

---

layout: false
class: about

.header[A Bit About Me]

## From Film Sound and VFX...

.center[<img src="../02_scripts/img/introduction/about_01_film.jpg" alt="Film sound and visual effects" style="width:80%;">]

???
I want to start by telling you a little about where I come from so you know what kind of experiences shaped the way I teach this course. It was not so long ago that I was sitting in your seats.

I started in CTech in 2021, and I graduated last year, in 2025. I hope I can provide some guidance, as someone who is still close enough to understand what it is like to start learning creative coding.

My path into creative coding did not begin with a computer science degree, it went through film sound, visual effects, virtual reality and then the MA Creative Technologies here at the Film University. Along the way I slowly moved from just using other people's tools to building my own, and creating tools for other artists. You might recognise parts of your own story in this, or you might come from a completely different direction, which is just as valuable in this room.

---

class: about

.header[A Bit About Me]

## ...into Virtual Reality

.subtitle[at WITHIN in LA]

.center[<img src="../02_scripts/img/introduction/about_02_vr.jpg" alt="Virtual reality at WITHIN" style="width:80%;">]

???
Tell the story of moving into technology from film.

---

class: about

.header[A Bit About Me]

## ...to CTech

.subtitle[Started MA in 2021]

.center[<img src="../02_scripts/img/introduction/about_03_ctech.jpg" alt="MA Creative Technologies" style="width:80%;">]

???
During the MA I worked on virtual production workflows, VR pieces and small creative tools that other people could use in their own projects. Those experiences convinced me that building tools and systems can itself be a creative act, not just support work for somebody else's art.

I graduated in 2025, and now I am on the teaching side of this course with very fresh memories of how it feels to learn this material. My hope is that this class gives you space to combine your own background with new technical skills in a way that feels honest and sustainable for you.

---

template:inverse

## _How do you define creativity?_

???
I want to start with a few open-ended questions so that we can get into this world of creative coding... first, I'll start with the question...

---

template:inverse

## _In what ways do you express creativity?_

---

template:inverse

## _What do you understand under the term coding?_

---

template:inverse

## _How do you code?_

---

layout: false

## Today

--

01 **Creative Coding** - What is it?

--

02 **Examples** - What have others done?

--

03 **Learning Objectives** - Coding in this class

--

04 **Housekeeping** - Syllabus, schedule, assignments

--

05 **Setup** - VS Code, Git and GitHub

--

<br />
Next session, **Wed 16.12.**: Emergence and p5.js

---

template:inverse

# Creative Coding

Examples  
Learning Objectives  
Housekeeping  
Setup

---

layout: false

.header[Creative Coding]

<br /><br />

> "In some ways, **programming** is like **painting**. You start with a blank canvas... You use a combination of science, art, and craft to determine what to do with them."

.right[_- Andrew Hunt, author of The Pragmatic Programmer_]

---

.header[Creative Coding]

## _What could we consider practices of creative coding?_

--

- **Producing something expressive rather than practical**  
  Programming for the sake of art

--

- **Using software or hardware in unintended ways**  
  Bending or hacking software or hardware creatively

--

- **Building tools that help others be creative**  
  Giving others the ability to create or collaborate

--

- **??**

???

There are actually no fixed definitions of what creative coding means.

Within CTech we understand creative coding as the three points above.

The last aspect of developing tools is somewhat detached and not necessarily part of a common understanding of creative coding. However, to us it is an equally important topic. We would like to integrate tool development into our portfolio with the goal of developing tools beyond the obvious and beyond practicability. When thinking about tool development in the context of web technologies, collaborative work and sharing ideas, content, etc. in the virtual space are exciting directions to go.

---

.header[Creative Coding]

<br /><br />

> Aesthetics, insight, joy, dialog, politics, collaboration, augmentation, emotion, perspectives, friendship,...

--

<br />
*How could you explore one of the above mentioned terms with a software project?*

---

.header[Creative Coding]

## A Creative Approach to Coding

--

> What do I have available, and what can I do with it beyond the obvious?

--

# ☝🏻

???

- "Available" also refers to your own skill set.

---

template:inverse

Creative Coding ✓

# Examples

Learning Objectives  
Housekeeping  
Setup

---

layout: false

.header[Examples]

## Generative Art

.center[[<img src="../02_scripts/img/introduction/generative_art_video.jpg" alt="Generative Art video" style="width:62%;">](https://www.youtube.com/watch?v=qtPi0JvmWbs)]

.footnote[[[Generative Art - Generative Art Summer School, School of Architecture, Southeast University, 2019 ⬀]](https://www.youtube.com/watch?v=qtPi0JvmWbs)]

---

.header[Examples]

## Everything in Existence

.center[[<img src="../02_scripts/img/introduction/fuse_everything_in_existence.jpg" alt="Everything in Existence by fuse*" style="width:62%;">](https://fuseworks.it/exhibition/artechouse-everything-in-existence)]

.caption[fuse* - Everything in Existence]

.footnote[[[About the project ⬀]](https://fuseworks.it/exhibition/artechouse-everything-in-existence)]

???
Everything in Existence is the first solo exhibition by fuse* and traces a line that highlights the evolution of the studio's practice over the past ten years of activity. Four multimedia installations invite audiences to experience different perceptions of reality. The exhibition is designed to remind us that we are all part of something bigger, inspired by the concept of interconnectedness.

The works share common ground since they are generated by software processing data in real time. The data may be derived from interactions with the viewer (Snowfall), from social networks (Amygdala), from sound (Clepsydra) or from the software itself (Multiverse). The generative technique creates "living" art that constantly renews itself and changes before one's eyes, rewarding prolonged viewing and repeat visits.

---

.header[Examples | Generative Systems]

## Fidenza

.center[
<img src="../02_scripts/img/introduction/fidenza_01.jpg" alt="Fidenza output 1" style="width:23%;"> <img src="../02_scripts/img/introduction/fidenza_02.jpg" alt="Fidenza output 2" style="width:23%;"> <img src="../02_scripts/img/introduction/fidenza_03.jpg" alt="Fidenza output 3" style="width:23%;"> <img src="../02_scripts/img/introduction/fidenza_04.jpg" alt="Fidenza output 4" style="width:23%;">
]

Tyler Hobbs, 2021

[[Fidenza ⬀]](https://tylerxhobbs.com/fidenza) [[Flow Fields essay ⬀]](https://www.tylerxhobbs.com/words/flow-fields)

???

- Tyler Hobbs, released on Art Blocks on June 11, 2021.
- Every output is generated by the same algorithm. Collectors minted an output without knowing what they would get.
- The core is a flow field: a grid of angles, usually driven by noise. Curves follow the angles across the canvas.
- On top of that he draws thick curved shapes and checks that they don't overlap. Then a lot of parameter tuning: palettes, scale, density.
- His essay "Flow Fields" explains the technique step by step. It's a good read after we've done noise and loops, you can code along with it.
- Context: Fidenza came out of the 2021 NFT boom and some outputs sold for very high prices. Worth talking about what that means for generative art, authorship and editions.

Image: https://tylerxhobbs.com/fidenza

---

.header[Examples | Practice]

## Daily Sketches

.center[
<img src="../02_scripts/img/introduction/lieberman_01.jpg" alt="Sketch by Zach Lieberman" style="max-height:330px; max-width:100%;">
]

Zach Lieberman, daily since 2016

[[Future Sketches, MIT Media Lab ⬀]](https://media.mit.edu/groups/future-sketches/projects)

???

- Zach Lieberman has posted a small code sketch on Instagram every day since New Year's Day 2016. That's ten years now.
- He leads the Future Sketches group at the MIT Media Lab and co-founded the School for Poetic Computation in 2013. He's also one of the people behind openFrameworks.
- Most sketches are small: a shape, a motion, a colour idea. Many of them later turn into bigger works.
- This is the habit I'd like you to build in this course. Small exercises, often, rather than one big project at the end.
- Show 30 seconds of his Instagram feed.

Image: https://dam-prod.media.mit.edu/x/2019/11/15/zachL-2.png

---

.header[Examples | Practice]

## Genuary

.center[
<img src="../02_scripts/img/introduction/genuary_01.png" alt="genuary.art" style="max-height:330px; max-width:100%;">
]

One prompt a day, every January since 2021

[[genuary.art ⬀]](https://genuary.art/)

???

- Genuary is a community challenge: one generative art prompt for each day of January.
- Thousands of people post their sketches, in p5.js, three.js, shaders, Processing, whatever they like.
- It starts in January, right after this session. If you want extra practice, join in and post your sketches.
- No need to do all 31. Picking a few prompts is fine.

Image: screenshot of https://genuary.art/ (Dec 2026)

---

.header[Examples | Practice]

## The Nature of Code

.center[
<img src="../02_scripts/img/introduction/natureofcode_01.jpg" alt="The Nature of Code, 2nd edition" style="max-height:330px; max-width:100%;">
]

Daniel Shiffman, 2nd edition, 2024

[[natureofcode.com ⬀]](https://natureofcode.com)

???

- Daniel Shiffman (NYU ITP, The Coding Train). The second edition came out in 2024 and uses p5.js.
- It covers simulating natural systems: randomness, vectors, forces, particles, flocking, cellular automata, up to neural networks.
- The whole book is free to read online on natureofcode.com, under Creative Commons.
- Good companion for the Emergence part of today.

Image: https://natureofcode.com/

---

.header[Examples | Bodies and Environments]

## Pulse Topology

.center[
<img src="../02_scripts/img/introduction/pulsetopology_01.jpg" alt="Pulse Topology by Rafael Lozano-Hemmer" style="max-height:330px; max-width:100%;">
]

Rafael Lozano-Hemmer, 2021

[[Pulse Topology ⬀]](https://www.lozano-hemmer.com/pulse_topology.php)

???

- Rafael Lozano-Hemmer, 2021. First shown at The Bentway in Toronto, since then in Basel, New York, Hong Kong, Miami and others.
- Thousands of light bulbs (3,000 or 10,000 depending on the version) hang at different heights.
- Visitors hold a pulse sensor. Their heartbeat is recorded and played back as flickering light and sound.
- Each new recording replaces the oldest one. So the piece is always made of the last few thousand visitors.
- Simple to describe as input, mapping and output. That's how we'll think about interactive work in this course.

---

.header[Examples | Bodies and Environments]

## Breathing with the Forest

.center[
<img src="../02_scripts/img/introduction/breathingforest_01.jpg" alt="Breathing with the Forest by Marshmallow Laser Feast" style="max-height:330px; max-width:100%;">
]

Marshmallow Laser Feast, 2023

[[Breathing with the Forest ⬀]](https://marshmallowlaserfeast.com/project/breathing-with-the-forest/)

???

- Marshmallow Laser Feast, London studio, 2023.
- They scanned a capinuri tree in the Amazon in 2020 with LiDAR and photogrammetry, plus ambisonic field recordings.
- The installation is three large screens and 20.2-channel sound. Visitors are asked to breathe along with the forest.
- For you as film students: scans and point clouds are footage too. The data becomes the material.

Image: https://marshmallowlaserfeast.com/project/breathing-with-the-forest/

---

.header[Examples | AI]

## The Zizi Show

.center[
<img src="../02_scripts/img/introduction/zizi_01.jpg" alt="The Zizi Show by Jake Elwes" style="max-height:330px; max-width:100%;">
]

Jake Elwes, 2020 - 2023

[[The Zizi Show ⬀]](https://www.jakeelwes.com/about-zizi/)

???

- Jake Elwes, a deepfake drag cabaret. First online version for the Edinburgh International Festival in 2021, then an installation commissioned by the V&A in London (2023-24).
- Made together with 21 drag performers from London and the UK. The models were trained on video of their performances, with their consent.
- "Zizi" is a blend of all the performers' data.
- It asks questions about AI in a playful way: who is in the training data, who isn't, and who agreed to it.
- Question for the room: if we trained a model on this class, what would it take to do that fairly?

---

.header[Examples | AI]

## Learning to See

.center[
<img src="../02_scripts/img/introduction/learning_to_see_01.jpg" alt="Learning to See: Gloomy Sunday by Memo Akten" style="max-height:330px; max-width:100%;">
]

Memo Akten, 2017

[[Learning to See ⬀]](https://www.memo.tv/works/learning-to-see/)

???
Learning to See is an ongoing collection of works that use machine learning algorithms to reflect on ourselves and how we make sense of the world. The picture we see in our conscious mind is not a mirror image of the outside world, but is a reconstruction based on our expectations and prior beliefs. An artificial neural network looks out onto the world, and tries to make sense of what it is seeing. But it can only see through the filter of what it already knows.

The interesting question isn't only "when you and I look at the same image, do we see the same colors and shapes?", but also "when you and I read the same article, do we see the same story and perspectives?"

Image: https://www.memo.tv/works/gloomy-sunday/

---

.header[Examples | Play]

## The Password Game

.center[
<img src="../02_scripts/img/introduction/passwordgame_01.png" alt="The Password Game" style="max-height:330px; max-width:100%;">
]

Neal Agarwal, 2023

[[The Password Game ⬀]](https://neal.fun/password-game/)

???

- Neal Agarwal, released June 27, 2023 on neal.fun.
- It starts like a normal password form. Then the rules keep coming: 35 in total, and all earlier rules still have to hold.
- Later rules ask for the current moon phase, a chess move, today's Wordle answer, and you have to keep an egg called Paul alive.
- Over a million visits on the first day, over 10 million by October 2023.
- Let them play for 3 minutes. Then point out: every rule is a few lines of JavaScript checking a string. One idea, one web page.
- Other neal.fun pieces worth a look: Internet Artifacts (2023), Infinite Craft (2024).

Image: screenshot of https://neal.fun/password-game/ (Dec 2026)

---

.header[Examples | Collective]

## Human Shader

.center[
<img src="../02_scripts/img/introduction/humanshader_01.png" alt="Human Shader final image" style="height:250px;"> <img src="../02_scripts/img/introduction/humanshader_02.png" alt="Human Shader worksheet" style="height:250px;">
]

Inigo Quilez, 2023

[[Human Shader ⬀]](https://holo.mg/stream/inigo-quilez-human-shader)

???

- Inigo Quilez is known for Shadertoy and for his work on signed distance functions and shader art.
- In 2023 he turned a shader into a crowd project. Each participant got one random pixel, calculated its colour by hand with pen and paper, and uploaded a photo of the calculation.
- Together the pixels form the final image.
- This is exactly what a fragment shader does: run the same small program for every pixel. Here the GPU is people.

Image: screenshot of https://humanshader.com/ and https://humanshader.com/humanshader_worksheet.pdf

---

.header[Examples | Collective]

## r/place

.center[
<img src="../02_scripts/img/introduction/rplace_01.png" alt="r/place 2022, last canvas before the white-out" style="max-height:330px; max-width:100%;">
]

Reddit, 2017, 2022, 2023

[[r/place ⬀]](https://en.wikipedia.org/wiki/R/place)

???

- An April Fools' experiment by Reddit. First run April 1-3, 2017, repeated in April 2022 and July 2023.
- 2017: a 1000 x 1000 pixel canvas, 16 colours. Each user could place one pixel, then had to wait 5 to 20 minutes.
- Over a million people took part in 2017. In 2022 it grew to 2000 x 2000 pixels and 32 colours.
- Communities formed, made flags and logos, defended them, fought over space. Some used scripts and bots to place pixels.
- Simple rules, lots of participants, and something nobody planned emerges. That's a good lead into Emergence later today.
- Show the 2017 timelapse and ask: what rules produced this?

Image: https://github.com/placeAtlas/atlas-2022 (2022 canvas just before the white-out)

---

template: inverse

## _What type of tools are possible through the web?_

---

layout: false

.header[Examples]

## Live Coding

.left-even[
[Hydra](https://hydra.ojack.xyz/docs/#/)

<img src="../02_scripts/img/introduction/hydra_01.png" alt="hydra_01" style="width:110%;">
]
.right-even[
* For audiovisual performances
* Open-source
* All levels
]

???

With [Hydra](https://hydra.ojack.xyz/docs/#/) you can live code in the browser for audiovisual performances. It is free and open-source and made for beginners and experts alike.

- https://hydra.ojack.xyz/?sketch_id=ritchse_3
- https://hydra.ojack.xyz/docs/#/

---

.header[Examples]

## Live Coding

.left-even[
[Strudel](https://strudel.cc)

```javascript
s("bd*2 [~ sd] hh*4 <cp rim>")
```
]
.right-even[
* Music with code, in the browser
* Based on TidalCycles
* Works together with Hydra
]

???

Strudel is TidalCycles ported to JavaScript, by Felix Roos, Alex McLean (yaxu) and others, around since 2022. It runs in the browser, nothing to install.

Live demo, about 5 minutes. Click once on the page first so the browser allows audio. Ctrl/Cmd+Enter runs, Ctrl/Cmd+. stops. Keep the snippets in a text file and paste, only do the small edits live.

1. A beat: `s("bd sd")`, then `s("bd sd cp hh")`. Adding sounds doesn't make the loop longer, everything is squeezed into one cycle.
2. Mini-notation: `s("bd*2 [~ sd] hh*4 <cp rim>")`. `*` repeats, `[ ]` groups, `~` is a rest, `< >` alternates each cycle.
3. Melody: `n("0 2 4 <5 7>").scale("A:minor").s("sawtooth").lpf(sine.range(500,1000).slow(8)).lpq(5).room(.3)`
4. Visuals: `note("c2 a2 eb2").euclid(5,8).s("sawtooth").lpf(300)._pianoroll()`. Euclidean rhythms are an algorithm you could code yourself in p5.
5. Strudel + Hydra, same pattern for sound and image:

```
await initHydra()
let pattern = "3 4 5 [6 7]*2"
shape(H(pattern)).out(o0)
n(pattern).scale("A:minor").piano().room(1)
```

- Workshop: https://strudel.cc/workshop/getting-started/
- Switch Angel's live coding videos are good inspiration: https://hackaday.com/2025/10/16/live-coding-techno-with-strudel

---

.header[Examples]

## three.js Showcase

.center[
<img src="../02_scripts/img/introduction/threejs_showcase_01.jpg" alt="threejs.org showcase grid" style="max-height:330px; max-width:100%;">
]

[[threejs.org ⬀]](https://threejs.org/)

???

The threejs.org homepage is a grid of around 200 projects, newest first. It changes all the time, so check before class. Picks from December 2026:

- Codevember 2026 (https://mrdoob.github.io/codevember-2026/): daily sketches in November by mrdoob, who started three.js, and others. #19 "Erosion" is a walkable procedural canyon in WebGPU. Same idea as Genuary and Zach Lieberman's daily sketches.
- The Mechanical Pianist (https://csimpkins22.github.io/mechanical-pianist/): two robot hands play a MIDI piano performance in real time. Data driving animation.
- CHIMERA (https://www.chimera.audio/): a voice synthesizer that simulates the human airway. three.js as an instrument.
- Shopify BFCM Live Globe (https://bfcm.shopify.com/): live sales data on a globe during Black Friday. Data visualisation in industry.
- Bruno Simon's portfolio (https://bruno-simon.com): you drive a car through his portfolio. New version Dec 2025, three.js with WebGL/WebGPU, Rapier physics, fully open source on GitHub (brunosimon/folio-2025).

Image: screenshot of https://threejs.org/ (9 Dec 2026)

---

.header[Examples]

## three.js Examples

.left-even[
* Scene, camera, controls
* Models and animation
* Interaction
* Particles and flocking
]
.right-even[
* Shaders and TSL
* Post-processing
* Sound
* Physics
]

<br />
[[threejs.org/examples ⬀]](https://threejs.org/examples/)

???

Around 620 examples, each with a button to view the source. Open them with threejs.org/examples/#name. One per topic:

- Scene, camera, controls: `misc_controls_orbit`, `webgl_camera`
- Models and animation: `webgl_loader_gltf`, `webgl_animation_keyframes`, `webgl_animation_skinning_blending`. From Blender to the browser via glTF.
- Interaction: `webgl_interactive_cubes`. Raycasting, how the mouse picks an object in 3D.
- Particles and flocking: `webgl_points_waves`, `webgl_gpgpu_birds`, `webgpu_compute_birds`. Flocking on the GPU, links to Emergence.
- Shaders: `webgl_shader`, `webgl_shaders_ocean`. Links to Human Shader.
- TSL / WebGPU: `webgpu_tsl_galaxy`, `webgpu_tsl_procedural_terrain`, `webgpu_tsl_vfx_flames`, `webgpu_tsl_editor`. Shaders written in JavaScript. The editor lets you change them live.
- Post-processing: `webgl_postprocessing_unreal_bloom`, `webgl_postprocessing_afterimage`. Like compositing.
- Sound: `webaudio_visualizer`, `webaudio_orientation`
- Physics: `physics_rapier_basic`, `webgpu_compute_cloth`

Have them open the source of one example and find the animate loop. It's the same idea as draw() in p5.

---

template: inverse

## _Can generative AI be considered creative coding?_

???
Leave room for a real discussion here. We come back to AI tools in class when we talk about agentic coding (session on 13.01.).

---

template:inverse

Creative Coding ✓  
Examples ✓

# Learning Objectives

Housekeeping  
Setup

---

template: inverse

## _What do you want to get from the class?_

---

layout: false

.header[Learning Objectives]

## Learning Objectives

<img src="../02_scripts/img/introduction/objectives_network.jpg" alt="objectives_network" style="width:30%; float:right; margin-left:2em;">

With this course, you

--

- advance your ability to write code,

--

- advance your ability to conceptualize and design,

--

- acquire fundamental knowledge of web technologies,

--

- use software development in a creative context, and

--

- implement specific design goals.

.footnote[Image: [user SilverSpace707 on Reddit](https://www.reddit.com/r/creativecoding/)]

???

- The individual learning objectives highly depend on the skill level you start with.
- Assignments will be flexible and should be challenging for everybody.
- Topic-wise, we are also somewhat flexible.
- If you want to focus more on developing tools, not as a creative but for creatives, let's get into a conversation and see how to make it work (meaning, come and talk to me!).

---

.header[Learning Objectives]

## Programming in this Class

<img src="../02_scripts/img/introduction/vscode_class_repo.jpg" alt="vscode_class_repo" style="width:26%; float:right; margin-left:2em;">

**Goal**: The focus of this class is not "learn how to program", however it is the goal that you all learn how to program with this class. :)

**Approach**

- Weekly programming assignments
- Assignments are open-ended and related to the session's topics
- Assignments are evaluated on three levels: **concept**, **form** and **implementation**

???

- Overall, we do not cover language specifics in too much detail.
- You build your programming skills through the practical assignments and by looking into the details that you need for your assignment individually, making progress on your level.
- The web development specifics I cover as part of the class, such as web servers, asynchronous execution, ...

---

.header[Learning Objectives | Student Work]
.center[<img src="../02_scripts/img/introduction/hw_07_clausen.png" alt="hw_07_clausen" style="width:90%;">  
[by Phil Clausen]]

???
Some impressions of student projects of the previous years.

---

.header[Learning Objectives | Student Work]
.center[[<img src="../02_scripts/img/introduction/rueth_there_is_no_time.jpg" alt="THERE IS NO TIME" style="width:70%;">](https://interactive-album-project.netlify.app/sketch-detail/26)  
["THERE IS NO TIME" by Maximilian Rueth ⬀](https://interactive-album-project.netlify.app/sketch-detail/26)]

???
"THERE IS NO TIME" is a project that aims to create a cinematic, mysterious and escapist atmosphere. The cold, harsh environment of an arctic landscape, which at the same time represents a surreal beauty, is intended to create an unnatural, dream-like setting that has a certain hypnotic attraction. However, you shouldn't stay there too long, because the real world and its problems could catch up with you and time is running out. You have to act before it's too late.

Made with Reaper, Blender and Geometry Nodes, and three.js.

---

.header[Learning Objectives | Student Work]

## The Dark Side of Rock and Roll

> In this project, I explore the theory of live decoding audio signals through the creation of a dynamic three.js scene. In the set of a dark cave a shiny chromesphere follows the rhythm and character of a dramatic and percussive experimental music track.

.center[[The Dark Side of Rock and Roll by Adam Streicher ⬀](https://interactive-album-project.netlify.app/sketch-detail/28)]

???
Open the link and play the piece live.

---

.header[Learning Objectives | Student Work]
.center[<img src="../02_scripts/img/introduction/final_schreiber_01.png" alt="final_schreiber_01" style="width:80%;">  
[by Vi Schreiber] ]

---

.header[Learning Objectives | Student Work]
.center[<img src="../02_scripts/img/introduction/hw_07_fontain.png" alt="hw_07_fontain" style="width:95%;">  
[by Mathias Fontain]]

---

.header[Learning Objectives | Student Work]
.center[<img src="../02_scripts/img/introduction/hw_07_traber_02.png" alt="hw_07_traber_02" style="width:85%;">  
[by Markus Traber]]

---

.header[Learning Objectives | Student Work]
.center[<img src="../02_scripts/img/introduction/final_passing_01.png" alt="final_passing_01" style="width:78%;">  
[by Lisa Passing]]

---

.header[Learning Objectives | Student Work]
.center[<img src="../02_scripts/img/introduction/bischof.png" alt="bischof" style="width:100%;">  
[by Denise Bischof] ]

---

.header[Learning Objectives | Student Work]
.center[<img src="../02_scripts/img/introduction/postergenerator.png" alt="postergenerator" style="width:88%;">  
[by Anna Eschenbacher & Zainab Tariq] ]

---

.header[Learning Objectives | Student Work]
.center[<img src="../02_scripts/img/introduction/postergenerator_02.png" alt="postergenerator_02" style="width:88%;">  
[by Anna Eschenbacher & Zainab Tariq] ]

---

.header[Learning Objectives | Student Work]
.center[<img src="../02_scripts/img/introduction/final_pang_01.png" alt="final_pang_01" style="width:100%;">  
[by Marta Pang] ]

---

.header[Learning Objectives | Student Work]
.center[<img src="../02_scripts/img/introduction/final_rumpf_01.png" alt="final_rumpf_01" style="width:90%;">  
[by Tim Rumpf] ]

---

.header[Learning Objectives | Student Work]
.center[[<img src="../02_scripts/img/introduction/final_ho_01.png" alt="final_ho_01" style="width:80%;">](https://jonathanho.netlify.app)  
[by me ⬀](https://jonathanho.netlify.app) ]

---

template:inverse

Creative Coding ✓  
Examples ✓  
Learning Objectives ✓

# Housekeeping

Setup

???

- [Go through the syllabus](https://ctechfilmuniversity.github.io/lecture_ws2627_creative_coding_1/)

Resources

[[1] Awesome Creative Coding](https://github.com/terkelg/awesome-creative-coding)  
[[2] Research essay: The History of Processing](https://maxoffsky.com/research/research-essay-the-history-of-processing/)  
[[3] A History of Creative Coding](https://medium.com/@laserpilot/a-history-of-creative-coding-8771524b9775)

---

layout: false

.header[Housekeeping]

## The Syllabus

Everything about how this class works is in the syllabus:

[ctechfilmuniversity.github.io/lecture_ws2627_creative_coding_1 ⬀](https://ctechfilmuniversity.github.io/lecture_ws2627_creative_coding_1/)

--

- Wednesdays and Thursdays, 10:00-13:30, room 6119

--

- 9 sessions, 4 ECTS (120h in total)

--

- 4 session assignments + 1 final project

--

- Grade: 50% assignments, 50% final project

???
Open the syllabus and go through it together. Ask for questions at the end.

---

.header[Housekeeping]

## Schedule

.left-even[

**December 2026**

| | |
|---|---|
| Thu&nbsp;10.12. | Introduction, Setup |
| Wed&nbsp;16.12. | Emergence, p5.js |
| Thu&nbsp;17.12. | Instructions, Algorithmic Thinking |

]

.right-even[

**January 2027**

| | |
|---|---|
| Wed&nbsp;13.01. | The Web, Agentic Coding |
| Thu&nbsp;14.01. | Debugging, Space |
| Wed&nbsp;20.01. | three.js |
| Thu&nbsp;21.01. | Asynchronism |
| Wed&nbsp;27.01. | Systems, React |
| Thu&nbsp;28.01. | R3F, Final Project Kickoff |

]

???
Schedule and topics are subject to change.

---

.header[Housekeeping]

## Assignments

- Each assignment is in a `README.md` in [`01_sessions`](https://ctechfilmuniversity.github.io/lecture_ws2627_creative_coding_1/01_sessions/)

--

- Deadline: usually **Tuesday, end of day**, before the next class

--

- You submit through GitHub, into your own folder

--

- Late submissions: -15% of the session's points

--

- Assignment 01 is due **Tuesday, 12.01.** (after the break)

--

<br />
→ This is why we set up GitHub **today**.

---

.header[Housekeeping]

## AI Tools in This Class

- You are allowed to use AI tools, including coding agents

--

- You must **list and briefly describe** how you used them in every submission

--

- You must be able to **explain every line** you submit

--

- Use them to support your learning, not to replace it

--

<br />
We look at agentic coding in detail on **Wed 13.01.**

???
Short version of the policy in the syllabus. Don't go deep here; the agentic coding section in session 4 covers how to use agents well.

---

template:inverse

Creative Coding ✓  
Examples ✓  
Learning Objectives ✓  
Housekeeping ✓

# Setup

VS Code, Git and GitHub

---

layout: false

.header[Setup]

## Why Spend Time on This?

--

- Every assignment is handed in through **GitHub**

--

- Every project lives in a **folder** that you open in an **editor**

--

- Every tool we use later (npm, vite, Vercel, coding agents) builds on this

--

<br />
> In previous years, this was the **biggest point of confusion** in the class.

???
Be honest here: when I took this course, Git and GitHub were the most confusing part, and last year it took several sessions until everybody was comfortable with it. So we take the time today, together, until everybody has pushed something.

---

.header[Setup]

## Your Toolkit

| Tool | What it does |
|---|---|
| **VS Code** | The editor: where you write code and see your project |
| **Terminal** | Talk to your computer with text commands |
| **Git** | Saves snapshots (versions) of your project, on your computer |
| **GitHub** | Hosts your Git project online, so others can see it |
| **Markdown** | Simple text format for your submissions |
| **Browser** | Runs your code (and shows your errors) |

---

template:inverse

## VS Code

---

layout: false

.header[Setup | VS Code]

## Visual Studio Code

.left-even[

- Free, for macOS, Windows and Linux
- The most widely used code editor
- Download: [code.visualstudio.com ⬀](https://code.visualstudio.com/)

<br />
**Always open a folder, not a single file:**  
`File` → `Open Folder...`

]

.right-even[
<img src="../02_scripts/img/introduction/vscode_class_repo.jpg" alt="vscode_class_repo" style="width:85%;">
]

???
Show VS Code live: the Explorer, Search, Source Control, Extensions, and the integrated terminal. Open the class repo folder (after cloning) and show how the folder tree matches what students see on GitHub.

---

.header[Setup | VS Code]

## A Quick Tour

--

- **Explorer**: your project's files and folders

--

- **Search**: find text in all files

--

- **Source Control**: Git, built in (we use this today)

--

- **Extensions**: add features (e.g., Live Server)

--

- **Terminal**: `View` → `Terminal` (or `Ctrl + Backtick`)

--

- **Command Palette**: `Cmd + Shift + P` (Mac) / `Ctrl + Shift + P` (Windows) - find any command by typing

???
Live demo of each. The command palette is the most useful shortcut: you don't need to remember where anything is in the menus.

---

.header[Setup | VS Code]

## Extensions We Use

- **Live Server**: runs a local web server with one click (from session 4 on)

.center[<img src="../02_scripts/img/setup/golive.png" alt="golive" style="width:55%;">]

--

- **Markdown preview** is built in: `Cmd + Shift + V` / `Ctrl + Shift + V`

--

- Optional: **Prettier** (formats your code automatically)

---

template:inverse

## The Terminal

😱

---

layout: false

.header[Setup | Terminal]

## The Terminal

.left-even[

- A text interface to your computer
- You will need it for Git, npm and coding agents
- In VS Code: `Ctrl + Backtick`
- On Windows, use **Git Bash** (installed with Git)

]

.right-even[
<img src="../02_scripts/img/setup/terminal_01.png" alt="terminal_01" style="width:100%;">
]

---

.header[Setup | Terminal]

## Five Commands Are Enough for Now

```bash
pwd                # where am I?
ls                 # what is in this folder?
cd folder_name     # go into a folder
cd ..              # go one folder up
mkdir new_folder   # create a folder
```

--

- `Tab` completes file and folder names

--

- `Arrow Up` repeats your last command

--

- You can drag a folder from Finder / Explorer into the terminal to get its path

???
Let everybody open the terminal in VS Code and run `pwd` and `ls`. Reference with more commands: [Setup script - Terminal](../02_scripts/cc1_ws2627_02_setup_script.md#terminal--console).

---

template:inverse

## Git and GitHub

---

layout: false

.header[Setup | Git]

## Why Version Control?

.center[<img src="../02_scripts/img/github/final.png" alt="final" style="height:400px;">]

.footnote[[[PhD Comics ⬀]](https://phdcomics.com/)]

???
Everybody knows the "final_final_v3" problem. Version control replaces that with a clean history of snapshots.

---

.header[Setup | Git]

## Git

--

- Saves **snapshots** (called **commits**) of your project folder

--

- You can go back to any snapshot: nothing gets lost

--

- Runs **locally** on your computer

--

<br />
.center[<img src="../02_scripts/img/github/changes.jpg" alt="changes" style="width:55%;">]

---

.header[Setup | Git]

## Git vs. GitHub

.left-even[

**Git**

- The software that versions your files
- Runs on your computer
- Works offline

]

.right-even[

**GitHub**

- A website that hosts Git repositories
- Your online backup
- Where you hand in your assignments
- Where others can see your work

]

--

<div style="clear: both;"></div>

.center[A **repository** ("repo") is a project folder that Git tracks.]

---

.header[Setup | Git]

## Three Places Your Files Live

.center[<img src="../02_scripts/img/github/git_summary.jpg" alt="git_summary" style="width:40%;">]

--

1. **Working directory**: the files you edit

--

2. **Staging area**: changes you selected for the next snapshot (`add`)

--

3. **Repository**: the saved snapshots (`commit`)

---

.header[Setup | Git]

## And Then There Is GitHub

.center[<img src="../02_scripts/img/github/git-add-commit.png" alt="git-add-commit" style="height:250px;">]

- **push**: send your commits to GitHub
- **pull**: get the latest commits from GitHub

---

.header[Setup | Git]

## Honestly...

.center[<img src="../02_scripts/img/github/git_2x.png" alt="git_2x" style="width:30%;">]

.footnote[[[xkcd 1597 ⬀]](https://xkcd.com/1597/)]

???
Linus Torvalds, who created Git, called it "a version control system which is expressly designed to make you feel less intelligent". It does get easier with practice. In this class you only need a handful of commands, and no branches.

---

template:inverse

## Let's Set It Up

Together, step by step

---

layout: false

.header[Setup | Hands-On]

## Step 1: Install

- **VS Code**: [code.visualstudio.com ⬀](https://code.visualstudio.com/)

- **Git**: [git-scm.com/downloads ⬀](https://git-scm.com/downloads)
  - macOS: running `git --version` in the terminal offers to install it
  - Windows: install "Git for Windows" (includes Git Bash)

- **GitHub account**: [github.com/signup ⬀](https://github.com/signup)

- Send me your **GitHub username**, so I can add you to the class repository

???
Collect GitHub usernames right here and add everybody to the class repository as collaborators while they continue. Students without write access can't push.

Students can also apply for the free GitHub Student Developer Pack with their university email.

---

.header[Setup | Hands-On]

## Step 2: Tell Git Who You Are

Check that Git is installed: `git --version`

Then, once per computer:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

--

- Use the **same email** as your GitHub account

--

- Check it:

```bash
git config --global --list
```

???
If this step is skipped, the first commit fails with "Please tell me who you are". That's the most common error in the first week.

---

.header[Setup | Hands-On]

## Step 3: Clone the Class Repository

**Clone** = download a GitHub repository, including its history, and keep it connected

--

In VS Code:

1. `Cmd/Ctrl + Shift + P` → `Git: Clone`
2. Paste the URL:  
   `https://github.com/ctechfilmuniversity/lecture_ws2627_creative_coding_1.git`
3. Save it in a `Dev` or `Code` folder, **not** on your Desktop or in a cloud-synced folder
4. Open the cloned folder

???
VS Code asks you to sign in to GitHub the first time you push or clone a private repo. Follow the browser prompt.

Warn about iCloud / OneDrive / Dropbox folders: syncing tools and Git get in each other's way.

---

.header[Setup | Hands-On]

## Step 3: Clone - Terminal Version

```bash
cd ~/Dev
git clone https://github.com/ctechfilmuniversity/lecture_ws2627_creative_coding_1.git
cd lecture_ws2627_creative_coding_1
code .
```

- `code .` opens the current folder in VS Code  
  (if it doesn't work: in VS Code, `Cmd/Ctrl + Shift + P` → `Shell Command: Install 'code' command in PATH`)

---

.header[Setup | Hands-On]

## Step 4: Create Your Folder

```bash
docs/04_submissions/
└── yourlastname/          ← lower-case, no spaces
    └── 01/
        └── cc1_ws2627_01_yourlastname.md
```

--

- Only ever change files **inside your own folder**

--

- Write something in the `.md` file, e.g. `# Hello, I am ...`

--

- Save the file (`Cmd/Ctrl + S`)

---

.header[Setup | Hands-On]

## Step 5: Commit

In the **Source Control** panel of VS Code:

--

1. Your changed files are listed under **Changes**

--

2. Click **+** next to a file to stage it (= `git add`)

--

3. Write a short message, e.g. `add folder for yourlastname`

--

4. Click **Commit** (= `git commit`)

--

Terminal version:

```bash
git add docs/04_submissions/yourlastname
git commit -m "add folder for yourlastname"
```

---

.header[Setup | Hands-On]

## Step 6: Push

1. Click **Sync Changes** (pull + push in one step)

--

2. Open the class repository on [github.com ⬀](https://github.com/ctechfilmuniversity/lecture_ws2627_creative_coding_1) and find your folder

--

Terminal version:

```bash
git pull
git push
```

--

<br />
.center[**✅ Done when you can see your folder on GitHub.**]

???
Don't move on until everybody has pushed. Students who are done help their neighbours.

---

.header[Setup | Git]

## The Workflow, Every Time

--

1. **Pull**: get the latest changes (from me and the others)

--

2. **Work** on your files

--

3. **Stage** what belongs together

--

4. **Commit** with a short message that says what you did

--

5. **Push** to GitHub

--

<br />
> Pull **before** you start working, and pull again **before** you push.

---

.header[Setup | Git]

## Rules for the Class Repository

- Only change files in **your own folder**

--

- **Pull before you push**

--

- **Small commits** with clear messages beat one huge commit at the deadline

--

- No files larger than **25 MB** (use an Owncloud link instead)

--

- Never commit `node_modules/` (we come back to this in session 5)

--

- Never commit passwords or API keys

---

.header[Setup | Git]

## When Things Go Wrong

| Message | What it means | What to do |
|---|---|---|
| `Please tell me who you are` | Git doesn't know your name | Step 2 again |
| `rejected ... fetch first` | Someone pushed before you | `git pull`, then `git push` |
| `Permission denied` / `403` | You're not added yet, or not signed in | Ask me / sign in to GitHub |
| `CONFLICT` | Two changes to the same lines | See next slide |

--

<br />
- `git status` tells you where you are. Read it!

--

- Never use `--force`. Ask me instead.

???
Most conflicts in this class happen when someone edits a file outside their own folder, e.g. a shared index file.

---

.header[Setup | Git]

## Merge Conflicts

.center[<img src="../02_scripts/img/github/git_vscode_conflict.png" alt="git_vscode_conflict" style="width:70%;">]

- VS Code shows both versions: **Current** (yours) and **Incoming** (from GitHub)
- Choose one (or both), save, then commit
- Then push again

???
A conflict is not an error, it is Git asking you a question: "which version do you want?"

---

template:inverse

## Markdown

Your submissions are written in Markdown

---

layout: false

.header[Setup | Markdown]

## Markdown

.left-even[

```markdown
# Heading 1
## Heading 2

Some **bold** and *italic* text.

- a list item
- another one

[A link](https://p5js.org)

![An image](img/screenshot.png)

`inline code`
```

]

.right-even[

- Plain text with a few symbols
- GitHub renders it nicely
- Preview in VS Code:  
  `Cmd/Ctrl + Shift + V`
- Guide: [GitHub Markdown ⬀](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)

]

---

.header[Setup | Markdown]

## Code in Markdown

Use three backticks and the language name:

````markdown
```js
function setup() {
  createCanvas(400, 400);
}
```
````

--

Images and links use **relative paths** from the `.md` file:

```markdown
![My sketch](img/sketch_01.png)
```

???
Relative paths come back in session 4 with HTML. Getting them right in Markdown first is good practice.

---

.header[Setup]

## Cheat Sheet

| I want to... | VS Code | Terminal |
|---|---|---|
| Get the latest changes | Source Control → `...` → Pull | `git pull` |
| See what changed | Source Control panel | `git status` |
| Prepare a snapshot | **+** next to the file | `git add <file>` |
| Save a snapshot | Message + **Commit** | `git commit -m "message"` |
| Upload | **Sync Changes** | `git push` |
| Find any command | `Cmd/Ctrl + Shift + P` | |

<br />
More detail: [Script 02 - Setup](../02_scripts/cc1_ws2627_02_setup_script.md) and [Script 03 - Git & GitHub](../02_scripts/cc1_ws2627_03_github_script.md)

---

## Today

.left-even[

- Creative Coding ✓
- Examples ✓
- Learning Objectives ✓
- Housekeeping ✓
- Setup ✓

<br />

[Assignment 01 ↗︎](../01_sessions/01_emergence/README.md)  
Due **Tue 12.01.**, end of day

]

.right-even[

<br/><br/><br/>

# 🤯

]

---

## Next Session: Wed 16.12.

--

> What is emergence?

➝ 10 PRINT

--

> How do we make it ourselves?

➝ p5.js

--

<br />
Bring your laptop with VS Code, Git and your GitHub account working.

---

template: inverse

# The End

# 🚀
