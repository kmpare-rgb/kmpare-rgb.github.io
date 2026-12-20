---
category: Robotic tooling · RoBIM Technologies
tools: Pneumatics, End-of-arm tooling, Prototyping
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

## Design process

### Defining the Problem
One of the big takeaways from working in industry is that even a great solution can be useless if it is not solving the right problem. 

We make the best decisions we can based on the information we have at the given time, so it was essential that before I dove into the design, I fully understood the challenges and constraints of the product we were building. 

I spent a week on the floor manually framing the walls with one of our customers' carpenters. I learned all of the tips and tricks that carpenters use to manipulate the lumber to work for them and how they use techniques to straighten out lumber defects. Through physically building wall panels with my own hands, I learned about the building intricacies that aren't shown on the drawings and developed a good intuition for the number of degrees of freedom I would need. 

![manual framing](PWManual.webp)

### Function & Risk Breakdown

Once I understood the requirements to build a code-compliant wall, I began breaking down the process into the various capabilities that were necessary and the assumptions I was making in order for those to be true. 

I made a best guess that the following modules were required:

- The Nailgun Module -- Capable of fastening the studs to the plates while minimizing gaps and meeting nailing requirements. 
- A Gripper Module -- Capable of aligning single to triple studs accurately for fastening while correcting twist and bow in the studs.
- A Flushing Module -- Ensures that the plates and studs are flush by correcting the crook of the plates.=

I then assessed the risk of each module by ranking them and listing all of my assumptions for why they were necessary and the various kinds of solutions that might work and the other assumptions associated with those solutions. 

Rather than trying to design a perfect solution with all three modules immediately, I determined which were the highest-risk and most critical functions so that I could design those first, test my assumptions, learn from them, and improve that module before integrating it into the final product.

### Capability Experiments

With the required capabilities defined, I started by designing and testing the modules that were the most critical and had the highest risk of failing. 

I went through capability experiments to test my assumptions and went through iterative design cycles when I learned something new that required me to modify my design. 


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
