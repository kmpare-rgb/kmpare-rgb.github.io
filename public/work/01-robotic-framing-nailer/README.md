---
category: RoBIM Technologies Inc.
tools: Pneumatics, End-of-arm tooling, Prototyping
crop: bottom
---

# Robotic Framing Nailer

A tool combining a framing nailer with a custom design so that one robot can handle, align, and fasten timber wall panels.

![The framing tool on the wrist of the ABB robot](NailgunHero.webp)

## The Task

With recurring customer POs for manually built partition walls, the goal of this project was to design a tool that would allow a single industrial robot to automate the framing portion of our wall panel production.

The most important part of this project was properly defining the engineering problems I was solving. Each of our customers’ wall panels was unique, with single, double, or triple 2×4 studs and built-up sections that often included horizontal 2×6s. The panels varied in length up to 12 feet and in height from 8 to 10 feet.

Working with dimensional lumber also introduced challenges that had to be considered in the design. A 2×4, for example, has nominal dimensions of 1.5 × 3.5 inches, but the actual dimensions could vary by up to 1/8 inch. Lumber also has defects like crook, bow, twist, and wane, all of which affect how it behaves when manipulated. A stud could be placed in the correct position and still leave a gap at the joint.

I needed a tool that could bring irregular lumber into contact with the plate, align the members so they were flush, and hold everything in place for fastening.

To handle these challenges, the system needed a certain number of degrees of freedom. One of the key design decisions was determining which movements should be handled by the dynamic tilt table and which should be built into the robot’s end effector.

Overall, this was a fun challenge to tackle: developing an automated solution for building wall panels that would be used in real multi-family homes throughout the city.

![wall1](wallpic1.webp)

![wall2](Wallpic2.webp)
## Design Process

### Defining the Problem
One of the biggest lessons I’ve learned working in industry is that even a great solution can be useless if it isn’t solving the right problem.

We make the best decisions we can with the information we have at the time, so before diving into the design, it was essential that I understood the challenges and constraints of the product we were building.

I spent a lot of time on the shop floor manually framing walls alongside carpenters. I learned the tips and techniques carpenters use to manipulate lumber and work around defects, like straightening a bowed stud or bringing members flush at a joint.

Building the panels myself helped me understand the intricacies that don’t show up on the drawings. It also gave me a better intuition for the movements and degrees of freedom the automated system would need.

![manual framing](PWManual.webp)

### Function & Risk Breakdown

Once I understood what was required to build a code-compliant wall, I began breaking the framing process down into the functions the system would need to perform. I also listed the assumptions I was making about how each function could be achieved.

As a starting point, I identified three modules that I thought the end effector would need:
- Nailgun module: Fasten the studs to the plates while minimizing gaps and meeting the nailing requirements.
- Gripper module: Accurately align single, double, and triple studs for fastening while correcting for twist and bow.
- Flushing module: Bring the plates and studs flush with each other by correcting for crook in the plates.
I then assessed and ranked the risks associated with each module. For each one, I documented why I thought it was necessary, the different solutions that might work, and the assumptions behind those solutions.

Rather than trying to design all three modules into a perfect solution right away, I focused first on the most critical and highest-risk functions. This allowed me to test my assumptions, learn from the results, and improve each module before integrating it into the final design.

![labelled modules](labeledmodules.webp) 

![capability testing](assumptiontest.webp) 

### Module Development

With the required capabilities defined, I started by designing and testing the modules that were the most critical and had the highest risk of failing. 

I went through various capability experiments to test my assumptions and went through iterative design cycles when I learned something new that required me to modify my design. 

#### Nail Gun Module v1

In the first version of the nailgun design, I designed the mounting mechanism for the nailgun with a linear rail and carriage to allow for linear movement on the axis of where the nail shoots. I used an oversized pneumatic cylinder so that I could vary the force at which the nailgun pushed on the frame in order to close the gap, but not to overcome the frictional force from the aluminum gripper. While a nail gun safety is not typically used in automated nailing setups, I chose to use one for peace of mind and the fact that pushing the nail gun up against the frame had a functional advantage of helping close the gaps between the lumber. This version also has the cylinder inline with the nail gun, with the expectation that the cylinder used would be sized correctly and replaced parallel to the nail gun in the final product. 

I tested this module by using an old gripper design that had been decomissioned, and an aluminium extrusion frame out of existing parts we had. This frame while overbuilt, made it easy to later add on the first flushing module for testing, and was later refined to a move apropriate size. 

The nailgun carriage was a cheap test as it was just watercut plates that were drilled and tapped by myself. 

![CAD model of the framing tool and its mounting structure](tool-cad.webp)

### Fitting both tools on one wrist

I designed a pneumatic compliance system to take up variation in the lumber and close gaps before fastening.

- [Explain which part moves when the tool contacts the timber.]
- [Describe how you kept the gripper clear of the nailer during a pickup.]


### Running the tool on the robot

[Walk through one cycle in the video. Point out when the gripper engages, how the joint is aligned and what triggers the nailer.]

[Watch the combined tool move from joint to joint on the framing table](../framing-test.mp4)

## Final Design & Results

### From framing to sheathing

[Explain which operations you demonstrated with the finished tool and which steps were handled separately. Describe how you checked nail placement or joint gaps.]

![Robot reaching across the angled framing jig](cell.webp)
![Robot working over the face of a sheathed panel](sheathing.webp)

### Finished panels

- [Give the number and type of panels completed in the trial.]
- [Report a measured result and how you checked it. If you did not measure it, describe one visible outcome and one limitation.]

![Sheathed panel supported on the jig](panel.webp)
![Completed wall panels stacked in the shop](panels.webp)
