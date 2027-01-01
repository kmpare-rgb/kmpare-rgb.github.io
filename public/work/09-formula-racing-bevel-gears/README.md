---
layout: brief
category: Steering systems · UAlberta FSAE
tools: SolidWorks, Parametric CAD, Gear design
---

# Custom steering bevel gears

I redesigned a Formula SAE steering gearbox for a 1:1 ratio while keeping the original housing and 45° shaft layout.

![Steering gearbox with the bevel gears and intersecting shafts exposed](gearbox.webp)

## Highlights

I redesigned a Formula SAE steering gearbox to give equal input and output rotation inside the existing housing.

- **1:1 ratio** Matching 20-tooth gears replace the original 16- and 24-tooth pair.
- **45° shaft angle** Each gear has a 22.5° pitch cone so both shafts stay in place.
- **Fit check** I verified rotation and clearance in SolidWorks before sending the models for CNC machining.

## The task

The existing gearbox paired a 16-tooth gear with a 24-tooth gear. The team wanted equal rotation at the input and output without changing the shafts or the space available inside the car.

## Design process

### Splitting the shaft angle

I chose two 20-tooth gears to balance tooth strength, undercut risk and the available space. With matching gears, each pitch cone takes half of the 45° shaft angle.

- 22.5° pitch-cone angle per gear
- 20° pressure angle
- 1.5° draft between the large and small ends of the tooth space

![Parametric sketch of the pitch cone and tapered tooth geometry](geometry.webp)

### Building a tapered tooth

The teeth narrow toward the cone apex. I linked the tooth profiles to the pitch-cone geometry in SolidWorks so changes to one end carried through to the other.

![CAD model of the matching 20-tooth bevel gears in mesh](mesh.webp)

## Final design & results

I aligned the gears to the original shaft axes and used gear mates to check the 1:1 rotation in the assembly. After checking clearance in the housing, I sent the models to a team sponsor for CNC machining.

### Physical validation

[If you tested the machined pair, describe the tooth contact pattern, measured backlash and steering feel under load. Otherwise, describe the first check you plan to run.]
