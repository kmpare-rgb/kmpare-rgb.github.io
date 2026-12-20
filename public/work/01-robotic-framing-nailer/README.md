---
category: Robotic tooling · RoBIM Technologies
tools: Pneumatics, End-of-arm tooling, Prototyping
---

# Robotic framing nailer

I combined a pneumatic gripper and a framing nailer so one robot could handle, align and fasten timber wall components.

![The framing tool on the wrist of the ABB robot](nailer.webp)

## The task

A stud can be in the right position and still leave a gap at the joint. I needed a tool that could bring irregular lumber into contact with the plate and hold it there for fastening.

- Handle single, double and triple studs.
- Give the gripper and nailer access to the same joint.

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
