---
layout: default
title: Script 01 - Introduction
parent: Scripts
nav_order: 1
---


# Creative Coding I: Design & Communication

Jonathan Ho \| jonathan.g.ho@filmuniversitaet.de \| Film University Babelsberg KONRAD WOLF
Prof. Dr. Lena Gieseke \| l.gieseke@filmuniversitaet.de \| Film University Babelsberg KONRAD WOLF

---

# Script 01: Introduction

*Script Update History:*

| Date     | Change |
| -------- | ------ |
| 01-12-24 | Intro  |
| 09-12-26 | New examples for WS26/27 |


---

* [Creative Coding I: Design \& Communication](#creative-coding-i-design--communication)
* [Script 01: Introduction](#script-01-introduction)
    * [Creative Coding](#creative-coding)
        * [Design and Communication](#design-and-communication)
        * [Examples](#examples)
            * [Generative Systems](#generative-systems)
            * [Practice](#practice)
            * [Bodies and Environments](#bodies-and-environments)
            * [AI](#ai)
            * [Play](#play)
            * [Collective](#collective)
            * [Cinemetrics](#cinemetrics)
            * [Tools on the Web](#tools-on-the-web)
            * [Cloud-Based Systems](#cloud-based-systems)
        * [Learning Objectives](#learning-objectives)
    * [Tools and Environments](#tools-and-environments)
        * [Programming Languages](#programming-languages)
        * [Frameworks](#frameworks)
            * [Processing \& p5](#processing--p5)
            * [JavaScript](#javascript)
            * [C++](#c)
            * [Others](#others)
        * [Software](#software)
        * [Hardware](#hardware)
        * [Programming in this Class](#programming-in-this-class)
    * [Summary](#summary)
    * [Next](#next)
    * [Resources](#resources)

---

## Creative Coding

Think about the following questions for yourself for a moment:

*How would you define creativity?*

*What does it mean to you to be creative?*

<!-- ??? Discuss -->

*What do you understand as coding?*

<!-- ??? Discuss

 -->

There are actually no fixed definitions of what *creative coding* means. Within CTech we understand creative coding as:

* producing something expressive rather than focussing on a practical use,
* developing software beyond its standard usage scenarios, and
* developing tools that help others to be creative.

The last aspect of developing tools is somewhat detached and not necessarily part of a common understanding of creative coding. However, to us it is an equally important topic. We would like to further integrate tool development into our portfolio with the goal of developing tools beyond the obvious and beyond practicability. When thinking about tool development in the context of web technologies, collaborative work and sharing ideas, content, etc. in the virtual space are exciting directions to go.

> Aesthetics, insight, joy, dialog, politics, collaboration, augmentation, emotion, perspectives, friendship,...

*How could you focus with a software project on the above mentioned terms, such as friendship?*
  

Well, the above is still pretty vague. What does it mean specifically? The following aspects of content creation, data and media formats describe in more detail what can be considered as creative coding:

1. Algorithms and generative systems to create graphics and sounds  
    →  Procedural Generation and Simulation next term

2. The usage of smart, meaningful or unusual data sources
    * Images, video, sound
    * Camera and microphone
    * Online resources such as Twitter and Instagram
    * Mobile devices as sensors
    * ...

3. The employment of various output formats
    * Web
    * From large-scale such as buildings to small-scale such as smart watches
    * Multi-screen setups for example with mobile devices
    * ...

For your creative work, I would like to encourage you to use the following as guidance:

> What do we have available and what can we do with it beyond the obvious?


---

### Design and Communication


The main goal of the course *Creative Coding I: Design and Communication* is for you to explore with text-based programming different forms of designs and communication, be it through visuals, audio, text or data. Applications focus on a creative context investigating aesthetics, human experiences and insight, rather than practicality. At the same time, you will strengthen your skills to solve complex problems in a structured manner and to advance your programming techniques.

As one of our main means of communication is the web, we will focus on web-based programming environments such as p5, three.js and JavaScript in general. This gives us the unique opportunity to share our work easily and potentially with the community of all web users.  

  

*Who are all web users?*

### Examples

The examples below cover different areas of creative coding: generative systems, daily practice, bodies and environments, AI, play and collective work. They are a starting point. Follow the links and look around.

#### Generative Systems

##### Fidenza

![Fidenza](img/introduction/fidenza_01.jpg)

Tyler Hobbs, 2021. Every output comes from the same algorithm. The core is a flow field: a grid of angles, usually driven by noise, that curves follow across the canvas. His essay on flow fields explains the technique step by step and is a good read once we have covered noise and loops.

Website: [Fidenza](https://tylerxhobbs.com/fidenza) \| [Flow Fields essay](https://www.tylerxhobbs.com/words/flow-fields)

#### Practice

##### Daily Sketches

![Zach Lieberman](img/introduction/lieberman_01.jpg)

Zach Lieberman has posted a small code sketch every day since 2016. He leads the Future Sketches group at the MIT Media Lab, co-founded the School for Poetic Computation and is one of the people behind openFrameworks. Small exercises, done often, is the habit we want to build in this course.

Website: [Future Sketches, MIT Media Lab](https://media.mit.edu/groups/future-sketches/projects)

##### Genuary

![Genuary](img/introduction/genuary_01.png)

One generative art prompt for every day of January, since 2021. Thousands of people post their sketches in p5.js, three.js, shaders or whatever they like. You don't have to do all 31.

Website: [genuary.art](https://genuary.art/)

##### The Nature of Code

![The Nature of Code](img/introduction/natureofcode_01.jpg)

Daniel Shiffman, 2nd edition 2024, now with p5.js. It covers simulating natural systems: randomness, vectors, forces, particles, flocking, cellular automata and neural networks. The whole book is free to read online.

Website: [natureofcode.com](https://natureofcode.com)

#### Bodies and Environments

##### Pulse Topology

![Pulse Topology](img/introduction/pulsetopology_01.jpg)

Rafael Lozano-Hemmer, 2021. Thousands of light bulbs hang at different heights. Visitors hold a pulse sensor, and their heartbeat is played back as flickering light and sound. Each new recording replaces the oldest one, so the piece is always made of the last few thousand visitors. Input, mapping, output: that's how we will think about interactive work in this course.

Website: [Pulse Topology](https://www.lozano-hemmer.com/pulse_topology.php)

##### Breathing with the Forest

![Breathing with the Forest](img/introduction/breathingforest_01.jpg)

Marshmallow Laser Feast, 2023. A tree in the Amazon, scanned with LiDAR and photogrammetry and recorded with ambisonic microphones. The installation asks visitors to breathe along with the forest. Scans and point clouds are footage too.

Website: [Breathing with the Forest](https://marshmallowlaserfeast.com/project/breathing-with-the-forest/)

#### AI

##### The Zizi Show

![The Zizi Show](img/introduction/zizi_01.jpg)

Jake Elwes, 2020 - 2023. A deepfake drag cabaret, made together with drag performers from the UK. The models were trained on video of their performances, with their consent. It asks in a playful way who is in the training data and who agreed to it.

Website: [The Zizi Show](https://www.jakeelwes.com/about-zizi/)

##### Learning to See

![Learning to See](img/introduction/learning_to_see_01.jpg)

Memo Akten, 2017. A neural network looks at the world, but it can only see through the filter of what it already knows. The work uses that to reflect on how we make sense of the world ourselves.

Website: [Learning to See](https://www.memo.tv/works/learning-to-see/)

#### Play

##### The Password Game

![The Password Game](img/introduction/passwordgame_01.png)

Neal Agarwal, 2023. It starts like a normal password form, then the rules keep coming. Every rule is a few lines of JavaScript checking a string. One idea, one web page, millions of players.

Website: [The Password Game](https://neal.fun/password-game/)

#### Collective

##### Human Shader

![Human Shader](img/introduction/humanshader_01.png)

Inigo Quilez, 2023. Each participant got one pixel and calculated its colour by hand with pen and paper. Together the pixels form the final image. That's what a fragment shader does: run the same small program for every pixel. Here the GPU is people.

Website: [Human Shader](https://humanshader.com/)

##### r/place

![r/place](img/introduction/rplace_01.png)

Reddit, 2017, 2022 and 2023. A shared canvas where each user could place one pixel and then had to wait several minutes. Communities formed, drew flags and logos, and fought over space. Simple rules, many participants, and something nobody planned.

Website: [r/place on Wikipedia](https://en.wikipedia.org/wiki/R/place)

#### Cinemetrics

[![cinemetrics](img/introduction/cinemetrics.png)](http://cinemetrics.fredericbrodbeck.de/)  
[[Cinemetrics by Frederic Brodbeck]](http://cinemetrics.fredericbrodbeck.de/)

Website: [Cinemetrics](http://cinemetrics.fredericbrodbeck.de/)

#### Tools on the Web

What type of tools are possible through the web? A few that we will use or look at:

* [Hydra](https://hydra.ojack.xyz/): live coding visuals in the browser
* [Strudel](https://strudel.cc/): live coding music in the browser, based on TidalCycles
* [three.js](https://threejs.org/): 3D in the browser. Go through the [showcase](https://threejs.org/) and the [examples](https://threejs.org/examples/).

#### Cloud-Based Systems

[The Evolution of Media Creation - A 10-Year Vision for the Future of Media Production, Post and Creative Technologies](https://movielabs.com/):


![movielabs_01](img/introduction/movielabs_01.png)  
![movielabs_02](img/introduction/movielabs_02.png)  

> All assets are created or ingested straight into the cloud and do not need to be moved.

> Applications com to the data.

---


*Do you know of any creative coding examples? Please share!*

---

### Learning Objectives

With this course, you will 

* advance your ability to write code,
* advance your ability to conceptualize and design,
* acquire fundamental knowledge of web technologies,
* use software development in a creative context, and
* implement specific design goals.

The individual learning objectives highly depend on the skill level you start with. Assignments will be flexible and should be challenging for everybody. Topic-wise, we are also somewhat flexible. If you want to focus more on developing tools, not as a creative but for creatives, let's get into a conversation and see how to make it work (meaning, come and talk to me!).

Here some impressions of student projects of the previous years:

![hw_03_clausen](img/introduction/hw_03_clausen.png)  
[by Phil Clausen]  
![hw_03_stimberg](img/introduction/hw_03_stimberg.jpg)  
[by Simon Stimberg]  
![hw_06_stimberg](img/introduction/hw_06_stimberg.png)  
[by Simon Stimberg]  
![hw_07_clausen](img/introduction/hw_07_clausen.png)  
[by Phil Clausen]  
![hw_07_detje_01](img/introduction/hw_07_detje_01.png)  
[by Simon Detje]  
![hw_07_detje_02](img/introduction/hw_07_detje_02.png)  
[by Simon Detje]  
![hw_07_fontain](img/introduction/hw_07_fontain.png)  
[by Mathias Fontain]  
![hw_07_traber_04](img/introduction/hw_07_traber_02.png)  
[by Markus Traber]  
![hw_07_traber_05](img/introduction/hw_07_traber_03.png)  
[by Markus Traber]  
![e02_t01_tariq_01](img/introduction/e02_t01_tariq_01.png)  
[by Zainab Tariq]  
![e02_t03_lai_01](img/introduction/e02_t03_lai_01.png)  
[by Jacky Lai]  
![e02_t01_bischof_01](img/introduction/e02_t01_bischof_01.png)  
[by Denise Bischof]  
![bischof](img/introduction/bischof.png)  
[by Denise Bischof]  
![postergenerator](img/introduction/postergenerator.png)  
[by Anna Eschenbacher & Zainab Tariq]  
![postergenerator_02](img/introduction/postergenerator_02.png)  
[by Anna Eschenbacher & Zainab Tariq]  

---

As part of the introduction, I would like to give you an overview of possible languages, tools and environments for creative coding. I classify these aspects into:

## Tools and Environments

1. Programming Languages and Frameworks
2. Software
3. Hardware


### Programming Languages

* JavaScript
* Python
* C++
* Java
* C#
* Scala
* Clojure
* Rust
* Kotlin


### Frameworks

> A software framework is a universal, reusable software environment that provides particular functionality as part of a larger software platform to facilitate development of software applications, products and solutions.

* A special case of software libraries
* Abstractions of code wrapped in a well-defined Application Programming Interface (API)
* Contain some key distinguishing features

[[Wikipedia: Software Framework]](https://en.wikipedia.org/wiki/Software_framework)  
[[Stack Overflow: What is a software framework]](https://stackoverflow.com/questions/2964140/what-is-a-software-framework)


#### Processing & p5

* Processing & p5 provide frameworks and IDEs to easily create and work with graphics, sound and interaction.
    * Processing: Java-based and standalone
    * p5: Javascript wrapper for Processing and web-based
* The holy grail for artists and creative coders.
* Focus on simplicity for beginners but also suitable for prototyping for experts.


> Our mission is to promote software literacy within the visual arts, and visual literacy within technology-related fields — and to make these fields accessible to diverse communities. Our goal is to empower people of all interests and backgrounds to learn how to program and make creative work with code, especially those who might not otherwise have access to these tools and resources.

[[The Processing Foundation]](https://processing.org/)[[Crouch, M. (2019). 6 ways to get into creative coding. Creative Bloq.]](https://www.creativebloq.com/features/6-ways-to-get-into-creative-coding)

*On A Side Note:* Processing came first and still a bit better documented but to me it feels like as if the Processing Foundation is moving away from Processing and solely focus on p5 now. In this class we will only work with p5. You should chose between using Processing and p5 depending on the type of project, you are doing.

*When is it more suitable to use Processing, when p5?*

<!-- ??? Who has worked with Processing before? -->

#### JavaScript

JavaScript libraries directly relevant in the creative coding context (of course we will need base tools such as node.js as well):

* [p5.js](https://p5js.org/examples/)
* [sketch.js](http://soulwire.github.io/sketch.js/)
* [D3](https://d3js.org/)
* [PixiJS](http://www.pixijs.com/gallery)
* [Phaser](https://phaser.io/)
* [three.js](https://threejs.org/)
* [babylonjs](https://www.babylonjs.com/)
* [Modzilla Hubs](https://hubs.mozilla.com/)

<!-- ??? Any other suggestions? -->

#### C++

* [OpenFrameworks](https://openframeworks.cc/)
* [Cinder](https://libcinder.org/gallery)  
→ Creative Coding II next term: OpenFrameworks

#### Others

* [Nannou for Rust](https://nannou.cc/)
* [OpenRNDR for Kotlin](https://openrndr.org/)




### Software

- [Touch Designer](https://www.derivative.ca/), [vvvv](https://vvvv.org/), [Pure Data](https://puredata.info/), [Max/MSP](https://cycling74.com/)
- [MadMapper](https://madmapper.com/), [Millumin 2](https://www.millumin.com/v2/index.php), [VDMX](https://vidvox.net/), [Resolume](https://resolume.com/)
- [LUMOplay](https://www.lumoplay.com/)
- [Unity](https://unity3d.com), [Unreal](https://www.unrealengine.com)
- [Reaper](https://www.reaper.fm/), [Ableton](https://www.ableton.com)
- [Maya](https://www.autodesk.de/products/maya/overview), [Houdini](https://www.sidefx.com/), [3dsMax](https://www.autodesk.de/products/3ds-max/overview), [Cinema4D](https://www.maxon.net/de/produkte/cinema-4d/cinema-4d/), [ZBrush](https://pixologic.com/), [Allegorithmic](https://www.allegorithmic.com/)
- [Nuke](https://www.foundry.com/products/nuke), [After Effects](https://www.adobe.com/de/products/aftereffects.html), [Avid](https://www.avid.com/de/), [Premiere](https://www.adobe.com/products/premiere.html?promoid=PQ7SQBYQ&mv=other)
- [Flash](https://en.wikipedia.org/wiki/Adobe_Flash), [Director MX](https://en.wikipedia.org/wiki/Adobe_Director)
- [Photoshop](https://www.adobe.com/products/photoshop.html?promoid=PC1PQQ5T&mv=other), [Illustrator](https://www.adobe.com/products/illustrator.html?promoid=PGRQQLFS&mv=other), [InDesign](https://www.adobe.com/products/indesign.html)

...

Please refer to the [learning list about software](https://github.com/ctechfilmuniversity/ctech_resources/tree/master/learning) in the [ctech_resources](https://github.com/ctechfilmuniversity/ctech_resources) repo (and add to it if you know of something that is not included in the list)!

<!-- ??? Any other suggestions? -->


### Hardware

* Micro controllers
* Sensors, e.g. depth
* Projectors
* VR, AR, MR devices
* Displays
* Drone
* Eye, brain tracker  
→ Technology Introductions and Creative Technologies this term


### Programming in this Class

The focus of this class is not "learn how to program", however it is the goal that you all learn how to program with this class 😁. With this I mean that overall we do not cover language specifics in too much detail. Hopefully you build your programming skills through the practical assignments and looking into the details that you need for your assignment individually, making progress on your level.

<!--
The web development specifics I will cover as part of the class though such as:

* Web server, asynchrone execution, ...
* (Functional vs. Object Oriented programming)
-->

----

## Summary

As summary to this short introduction to creative coding, I like the following advertisements from Mercedes a lot. To me they represent us - Creative Technologists - very well.


![ad_mercedes_2](img/introduction/ad_mercedes_2.jpg)  
[[I believe in ad]](http://www.ibelieveinadv.com/commons2/mercedes-benz-left-brain-right-brain-einstein.jpg)

*On A Side Note*: Please keep in mind though that the theories of the sides of our brains having the above characteristics are simply wrong. Our brains are much more complex and there is no scientific evidence for tests such as "are you a left or right brain person"?

## Next

Next, it is time to look a bit more into our specific coding environment and needed setup.

## Resources

[[1] Awesome Creative Coding](https://github.com/terkelg/awesome-creative-coding)  
[[2] Research essay: The History of Processing](https://maxoffsky.com/research/research-essay-the-history-of-processing/)  
[[3] A History of Creative Coding](https://medium.com/@laserpilot/a-history-of-creative-coding-8771524b9775)  
[[4] Awesome Design](https://github.com/gztchan/awesome-design)  

---

The End  
🚀
