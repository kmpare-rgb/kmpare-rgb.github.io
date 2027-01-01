---
category: RoBIM Technologies Inc.
tools: Pneumatics, End-of-arm tooling, Prototyping
crop: bottom
---

# Robotic Framing Nailer

Designed a robotic end effector that grips, aligns, and nails lumber to automate the construction of partition walls.

![The framing tool on the wrist of the ABB robot](NailgunHero.webp)

## Highlights

I built a robot-mounted tool to bring warped studs and plates flush and hold the joint while driving nails.

- **Lumber variation** The jaws open 4 inches to accommodate bowed or twisted studs.
- **Joint alignment** A cylinder presses the plate down while play in the table lets the two faces meet.
- **Robot trials** The prototype aligned and fastened joints, but nail depth still varied.

![Framing tool mounted on the ABB robot](NailgunHero.webp)
![Nailer, gripper and flushing modules](labeledmodules.webp)
![Two versions of the nail gun carriage](Nailgunmodule.webp)
![The finished pneumatic gripper](GripperV2.webp)
[Robotic framing trial](../FramingVid.mp4)

## The Task

With recurring customer POs for manually built partition walls, the goal of this project was to design a tool that would allow a single industrial robot to automate the framing portion of our wall panel production.

The most important part of this project was properly defining the engineering problems I was solving. Each of our customers’ wall panels was unique, with single, double, or triple 2×4 studs and built-up sections that often included horizontal 2×6s. The panels varied in length up to 12 feet and in height from 8 to 10 feet.

Working with dimensional lumber also introduced challenges that had to be considered in the design. A 2×4, for example, has nominal dimensions of 1.5 × 3.5 inches, but the actual dimensions could vary by up to 1/8 inch. Lumber also has defects like crook, bow, twist, and wane, all of which affect how it behaves when manipulated. A stud could be placed in the correct position and still leave a gap at the joint.

I needed a tool that could bring irregular lumber into contact with the plate, align the members so they were flush, and hold everything in place for fastening.

To handle these challenges, the system needed a certain number of degrees of freedom. One of the key design decisions was determining which movements should be handled by the dynamic tilt table and which should be built into the robot’s end effector.

Overall, this was a fun challenge to tackle: developing an automated solution for building wall panels that would be used in real multi-family homes throughout the city.

![Wall panel with evenly spaced studs](wallpic1.webp)

![Wall panel with varying stud spacing](Wallpic2.webp)
## Design Process

### Defining the Problem
One of the biggest lessons I’ve learned working in industry is that even a great solution can be useless if it isn’t solving the right problem.

We make the best decisions we can with the information we have at the time, so before diving into the design, it was essential that I understood the challenges and constraints of the product we were building.

I spent a lot of time on the shop floor manually framing walls alongside carpenters. I learned the tips and techniques carpenters use to manipulate lumber and work around defects, like straightening a bowed stud or bringing members flush at a joint.

Building the panels myself helped me understand the intricacies that don’t show up on the drawings. It also gave me a better intuition for the movements and degrees of freedom the automated system would need.

![Wall panel assembled by hand on the framing table](PWManual.webp)

### Function & Risk Breakdown

Once I understood what was required to build a code-compliant wall, I began breaking the framing process down into the functions the system would need to perform. I also listed the assumptions I was making about how each function could be achieved.

As a starting point, I identified three modules that I thought the end effector would need:
- Nailgun module: Fasten the studs to the plates while minimizing gaps and meeting the nailing requirements.
- Gripper module: Accurately align single, double, and triple studs for fastening while correcting for twist and bow.
- Flushing module: Bring the plates and studs flush with each other by correcting for crook in the plates.
I then assessed and ranked the risks associated with each module. For each one, I documented why I thought it was necessary, the different solutions that might work, and the assumptions behind those solutions.

Rather than trying to design all three modules into a perfect solution right away, I focused first on the most critical and highest-risk functions. This allowed me to test my assumptions, learn from the results, and improve each module before integrating it into the final design.

![Nail gun, gripper and flushing modules](labeledmodules.webp) 

![Early framing capability test](assumptiontest.webp) 

### Module Development

With the required capabilities defined, I started by developing and testing the modules with the most critical functions and the highest risk of failure.

I used a series of capability experiments to test my assumptions. As I learned what worked and what needed to change, I revised the designs and tested them again.

#### Nail Gun Module
For the first version of the nail gun module, I mounted the nail gun on a linear rail and carriage, allowing it to move along the direction of the nail. An oversized pneumatic cylinder let me adjust how much force the nailgun applied to the frame. My goal was to use enough force to close gaps between the lumber without overcoming the friction holding the stud in the aluminum gripper.

I also chose to retain the nailgun’s safety mechanism. This gave me peace of mind, while pressing the nail gun against the frame also served the purpose of helping close gaps between the members.

For the first prototype, I positioned the cylinder inline with the nailgun. Once I determined the required cylinder size, I replaced it with a properly sized cylinder mounted parallel to the nailgun in the final design.

To test the module, I reused a decommissioned gripper and built a frame from aluminum extrusion we already had. The frame was overbuilt, but it made it easy to add the first flushing module for testing. I later refined it to a more appropriate size.

The nailgun carriage was a quick, low-cost way to test the concept: it consisted of waterjet-cut plates that I drilled and tapped myself.

![CAD model of the framing tool and mount](tool-cad.webp)

![Inline and parallel cylinder layouts](Nailgunmodule.webp)

#### Flushing Module

The flushing module ensures that the top surfaces of the studs and plates are flush before fastening. While mechanically simple, achieving consistent alignment across varying lumber geometries presented a significant design challenge.

![Pushdown cylinder and contact plate](pushdownv2.webp)

We assemble walls crown up, meaning the natural curvature of each plate faces upward, leaving a gap between the plate and the fabrication table. With both ends resting on the table, the plate behaves like a simply supported beam. As the point of application moves closer to either end, the force required to correct the crown increases substantially.

![Force needed to flatten a crowned plate](PlateCrown.webp)

To address this challenge, I drew inspiration from two manual framing techniques.
- On-site framing: Framers often use their body weight to flatten crowned lumber against the assembly surface. Replicating this technique pneumatically would require sizing the actuator for the worst-case loading condition near the ends of the plate.
- Prefabricated framing: When assembling walls on elevated tables, framers can instead lift the stud to meet the height of the crowned plate.
![Holding the lumber flush with body weight](FramerTop.webp)

My design combines both techniques by taking advantage of the existing backlash in the positioning table's gearbox.

With the gripper holding the stud in position, the pneumatic cylinder presses the crowned plate downward. As resistance increases, the backlash allows the table to shift slightly relative to the gripper until the pushdown mechanism contacts both surfaces. This brings the stud and plate flush without requiring the cylinder to overcome the full resistance of the crowned plate.

[Video of the technique](../FlushVid.mp4)

#### Gripper Module

The original gripper-nailer design used two SCHUNK JGP-P 125-1 grippers with custom-machined aluminum fingers, at a combined hardware cost of approximately $5,000 CAD. It was limited to fastening single studs, and its 26 mm stroke provided little clearance for accommodating bowed, twisted, or displaced lumber.

Rather than designing around another commercial gripper, I wanted to determine whether a single custom-designed pneumatic gripper could provide the required capabilities at a significantly lower cost.

![Original dual-gripper assembly](OriginalGripper.webp)

I chose a fixed-jaw parallel gripper over the original self-centering configuration. By pulling the lumber against a consistent datum and positioning the nailgun ¾ inch from that datum, the tool could maintain the correct initial fastening location for single, double, and triple studs.

I increased the stroke to 4 inches to accommodate variations in lumber geometry and incorporated cone-point M6 set screws into the gripping surfaces to reduce reliance on friction.

![Waterjet-cut aluminum plates before assembly](GripperPlates.webp)

I designed and fabricated the prototype using waterjet-cut aluminum plates, which I drilled, counterbored, and tapped myself. After experimentally evaluating its ability to resist off-center loads and rotational moments, I used topology optimization and FEA to reduce its mass by approximately 30%.

The resulting gripper had a hardware cost of approximately $700 CAD, a 4-inch stroke, and an actuator force of approximately 1,200 N at 100 psi.

Although the long-term goal is to use a single integrated tool for both pick-and-place and fastening, we chose to use separate end effectors for the initial automated workflow to reduce integration complexity.

![Assembled fixed-jaw pneumatic gripper](GripperV2.webp)

*For a more detailed look at the mechanical design, prototyping, experimental validation, and robotic integration, see my [Fixed-jaw pneumatic parallel gripper](/projects/fixed-jaw-pneumatic-parallel-gripper/) project.*

## Final Integration

### Mechanical & Pneumatic Integration

With the three modules developed, I integrated them into a single end effector using an aluminum extrusion frame. I chose a modular frame for this iteration to simplify modifications and accommodate changes as I continued testing the system.

I also integrated the pneumatic controls, incorporating adjustable flow controls for cylinder actuation and a dedicated pressure regulator for the nail gun. I designed and 3D printed custom mounting brackets to organize the pneumatic components and end caps to prevent sawdust accumulation within the extrusions.

![Image of the fully assembled end effector](NailgunHero.webp)

One of the integration challenges was working within the limited number of independently controlled pneumatic circuits available through the robot's existing quick-change interface. This required several compromises in the initial pneumatic configuration, which would later influence the fastening consistency of the tool.

### Robot Programming & Workflow

Using simulation software from RoBIM Technologies Inc., I developed the functions required to align and fasten studs based on reference frames within the digital wall assembly. These functions are converted into ABB RAPID code for execution on the industrial robot.

The initial automated workflow utilizes three interchangeable end effectors:

- **Pneumatic gripper:** Picks and places the lumber onto the fabrication jig.
- **Integrated framing nailer:** Aligns the studs, brings the members flush, and performs initial fastening.
- **Independent nailgun:** Completes the remaining fastening operations on built-up members.

[Video of the robotic framing process](../FramingVid.mp4)

This approach allowed me to develop and validate the underlying framing capabilities without introducing the additional mechanical complexity of a single multifunctional tool.

### Results & Future Development

The integrated prototype demonstrated the principal mechanical capabilities required to automate the framing process.

During final testing, I identified inconsistencies in nail penetration and firing behaviour. While the previous prototype had performed more consistently, the revised design highlighted the importance of dynamic loading, system rigidity, and actuator sequencing during fastening.

This reinforced the value of evaluating mechanical designs within their complete operating system, rather than validating each component exclusively under isolated conditions.

The next stage of development is to improve fastening repeatability and consolidate the three end effectors into a single multifunctional tool, reducing tool changes and simplifying the overall framing workflow.
