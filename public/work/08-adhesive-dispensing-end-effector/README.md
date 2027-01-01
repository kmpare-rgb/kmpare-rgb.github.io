---
layout: brief
category: Robotic tooling · RoBIM Technologies
tools: ABB RobotStudio, RAPID, Pneumatics, 3D printing
---

# Robotic adhesive dispensing

I adapted an electric caulking gun for an ABB robot and cut adhesive application time by 54.5% in a wall fabrication pilot.

![CAD assembly of the caulking gun, pneumatic trigger and robot mount](assembly.webp)

## Highlights

I adapted an electric caulking gun for an ABB robot to apply adhesive to wall panels.

- **54.5% less time** Measured against a professional framer applying the same bead in a production pilot.
- **Trigger control** A pneumatic cylinder pulls the trigger. A limit switch signals when the tube is empty.
- **Bead quality** I tuned robot speed, dispensing rate and nozzle height to keep the bead consistent.

![Robot applying adhesive along a framing member](application.webp)
![Caulking gun with a pneumatic trigger and quick-change mount](assembly.webp)
![Trial beads at different dispensing settings](trial.webp)
![Adhesive on the completed panel](bead.webp)

## The task

Applying adhesive by hand slowed down wall production, and the bead varied from one pass to the next. I needed a low-cost way to dispense a consistent bead across the studs and plates.

![ABB robot at the wall fabrication station](cell.webp)

## Design process

### Adapting a caulking gun

I compared an electric linear actuator, a pneumatic system and an off-the-shelf caulking gun. The gun was inexpensive and quick to deploy. I designed a printed quick-change bracket and added a small pneumatic cylinder to pull the trigger.

![Mounting bracket with the trigger mechanism and tube support](mount.webp)

### Supporting the cartridge and detecting an empty tube

A person supports the cartridge with a second hand. I added a U-bolt to carry that load and relieve stress on the plastic joints.

When the tube runs out, a limit switch signals the robot to stop dispensing, notify the operator and begin the reload sequence.

![Limit switch positioned on the mounting bracket above the gun](switch.webp)

### Tuning the bead

I programmed the IRB 6700 in RAPID using RobotStudio and the IRC5 controller. I varied three settings to tune the bead.

- Robot travel speed
- Dispensing speed on the gun
- Distance from the nozzle to the wood

![Trial beads on pieces of timber](trial.webp)
![Robot following the edges of the panel with the dispensing tool](application.webp)

I also adjusted how the nozzle lifted away at the end of each pass and the order in which the robot covered studs and plates.

## Final design & results

The tool went into pilot production. It applied a consistent bead and took 54.5% less time than a professional framer performing the same task.

![Adhesive laid along the framing members of the panel](bead.webp)
