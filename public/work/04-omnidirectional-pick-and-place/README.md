---
layout: brief
category: Mobile robotics · University of Alberta
tools: SolidWorks, Mechanism design, 3D printing
---

# Omnidirectional pick-and-place robot

I led mechanical design on a five-person team. Our robot used a guided scoop to collect and unload objects. We placed first out of 20 teams.

![Assembled four-wheel robot with its red scoop lowered](robot.webp)

## Highlights

I led mechanical design for a five-person team building a warehouse robot that could collect both balls and blocks.

- **1st of 20 teams** Our robot also won the innovation award. It collected all but one object autonomously.
- **One drive** A lead screw lifts the scoop. The guide rails tip it forward to unload.
- **15.28 mm travel** Four-link suspension modules let us adjust each wheel independently.

![Warehouse robot with the scoop lowered](robot.webp)
![Guide rails tip the scoop at the top of its travel](scoop.webp)
![Four-link suspension with an adjustable coilover](suspension.webp)
![Our five-person team after the competition](team.webp)

## The task

In our MCTR 260 warehouse challenge, one mechanism had to collect both balls and blocks, carry them across the arena and unload them at a destination. I wanted the team to be able to change the suspension or lift without rebuilding the chassis.

![The chassis, battery, controller and lift identified on the assembled robot](modules.webp)

## Design process

### Giving each wheel an independent module

I designed a four-link suspension around adjustable RC coilovers. Two mirrored versions covered all four corners, and a common mounting pattern let us swap modules as we tested them.

- 45 × 45 mm mounting pattern with M4 fasteners
- 15.28 mm of suspension travel
- Adjustable coilovers to replace the mismatched kit shocks

![Chassis CAD showing the mounting plates and four suspension modules](base.webp)
![CAD detail of the four links and angled coilover](suspension.webp)

### Keeping the wheels in contact

[Describe how you adjusted the coilovers on the assembled robot and what you observed when it moved sideways.]

![Mecanum wheel and coilover fitted beneath the chassis](wheel.webp)

### Lifting and unloading with one drive

I proposed a bevel gear pair that turns the drive through 90° to rotate a lead screw. I then guided teammates who were new to CAD as they designed the individual parts.

![CAD model of the scoop, screw drive and guide rails](lift.webp)
![The red scoop mounted on the prototype lift](prototype.webp)

The guide rails keep the scoop level as it rises. At the top, the path tips the scoop forward to unload it. That gave the controls team one motion to command for both lifting and dumping.

![Side views of the scoop in its tipped and level positions](scoop.webp)

## Final design & results

Our robot collected nearly every object autonomously. The last object required manual intervention. Our team placed first out of 20 teams and won the innovation award.

![The five team members holding the robot after the competition](team.webp)
