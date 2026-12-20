---
category: Robotic tooling · RoBIM Technologies
tools: Pneumatics, End-of-arm tooling, Prototyping
---

# Robotic Framing Nailer

A tool combining a framing nailer with a custom design so that one robot can handle, align, and fasten timber wall panels.

![The framing tool on the wrist of the ABB robot](NailgunHero.webp)

## The Task

With recurring customer POs for manually built partition walls, the goal of this project was to design a tool that would allow a single industrial robot to automate the framing portion of our wall panel production.

The most important part of this project was properly defining the engineering problems I was solving. Each customer’s wall panels were unique, with single, double, or triple 2×4 studs and built-up sections that often included horizontal 2×6s. The panels varied in length up to 12 feet and in height from 8 to 10 feet.

![](PWManual.webp)

Working with dimensional lumber also introduced challenges that had to be considered in the design. A 2×4, for example, has nominal dimensions of 1.5 × 3.5 inches, but the actual dimensions could vary by up to 1/8 inch. Lumber also has defects like crook, bow, twist, and wane, all of which affect how it behaves when manipulated. A stud could be placed in the correct position and still leave a gap at the joint.

I needed a tool that could bring irregular lumber into contact with the plate, align the members so they were flush, and hold everything in place for fastening.

To handle these challenges, the system needed a certain number of degrees of freedom. One of the key design decisions was determining which movements should be handled by the dynamic tilt table and which should be built into the robot’s end effector.

Overall, this was a fun challenge to tackle: developing an automated solution for building wall panels that would be used in real multi-family homes throughout the city.

## Design process

### Testing the joint

[Describe the assumption you tested with the nailer and fixture. What did you change between trials, and what did you look for at the joint?]

![A framing nailer lined up with a clamped timber joint on the test table](joint-test.webp)

### Fitting both tools on one wrist

I designed a pneumatic compliance system to take up variation in the lumber and close gaps before fastening.

- [Explain which part moves when the tool contacts the timber.]
- [Describe how you kept the gripper clear of the nailer during a pickup.]

![CAD model of the framing tool and its mounting structure](tool-cad.webp)

### Running the tool on the robot

[Walk through one cycle in the video. Point out when the gripper engages, how the joint is aligned and what triggers the nailer.]

[Watch the combined tool move from joint to joint on the framing table](../framing-test.mp4)

## Final design & results

### From framing to sheathing

[Explain which operations you demonstrated with the finished tool and which steps were handled separately. Describe how you checked nail placement or joint gaps.]

![Robot reaching across the angled framing jig](cell.webp)
![Robot working over the face of a sheathed panel](sheathing.webp)

### Finished panels

- [Give the number and type of panels completed in the trial.]
- [Report a measured result and how you checked it. If you did not measure it, describe one visible outcome and one limitation.]

![Sheathed panel supported on the jig](panel.webp)
![Completed wall panels stacked in the shop](panels.webp)
