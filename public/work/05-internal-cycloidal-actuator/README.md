---
layout: brief
category: Robotic actuation · Personal project
tools: SolidWorks, 3D printing, Raspberry Pi Pico, PID control
---

# Internal cycloidal actuator

I packaged a 15:1 cycloidal gearbox inside a custom brushless motor, keeping the assembly to 55 mm in length.

![CAD model of the assembled low-profile actuator](actuator.webp)

## Highlights

I fit the gearbox inside a brushless motor to shorten a robotic joint.

- **15:1 reduction** Two cycloidal discs run 180° out of phase to balance the rotating mass.
- **M6 dowels** Steel pins replace the outer ring of bearings to save radial space.
- **55 mm long** Stock pins kept the assembly above my 50 mm target. I’d test shorter pins next.

![Cross-section showing the gearbox inside the stator](section.webp)
![Exploded view of the motor and gearbox](exploded.webp)

## The task

I wanted a low-profile actuator for a robot joint. Putting a gearbox on the end of the motor would add length, so I set out to fit it inside the stator. My original target was less than 50 mm overall.

![Section through the motor showing the gearbox nested inside the stator](section.webp)

## Design process

### Balancing the discs

I chose a cycloidal drive to target low backlash. A single disc moves eccentrically, so I paired two discs 180° out of phase to balance the rotating mass.

I generated the lobe profiles parametrically in SolidWorks so I could adjust the geometry around the bearings I could buy.

![Cycloidal disc profile and the circular pattern of output bearings](disc.webp)

### Finding room for the bearings

I replaced the outer ring of bearings with M6 steel dowels to save radial space. Along the shaft, the stock pins still interfered with the bearings when I tried to shorten the assembly.

![Exploded assembly showing how the two discs, bearings and motor fit together](exploded.webp)

## Final design & results

The 100-part assembly fits a 15:1 reduction into 55 mm. Shorter, custom-machined pins are the next change I’d test to bring the design below 50 mm.

### Testing the actuator

- [Describe how you used the Raspberry Pi Pico and what feedback you measured.]
- [Give the measured output torque and test conditions. Distinguish peak from continuous torque and explain how you calculated it.]
