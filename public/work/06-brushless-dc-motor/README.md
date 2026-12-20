---
category: Electric motors · Personal project
tools: SolidWorks, 3D printing, Coil winding, Back-EMF testing
---

# 3D-printed brushless DC motor

I hand-wound a 36-slot motor and used a drill and a phone to estimate its speed constant at 443.4 RPM/V.

![Assembled motor prototype with the coils visible through the rotor](motor.webp)

## The task

I wanted to understand how the winding layout and magnetic circuit would affect a motor I could later use in a robotic actuator. I started with a 10010 laminated stator core and designed a 40-pole rotor around it.

![CAD model showing the rotor and printed motor housing](motor-cad.webp)

## Design process

### Locating the rotor magnets

I modelled the bearings, stator and magnet positions in SolidWorks. I printed the housing and rotor components in PLA Pro and adjusted the fits through successive assemblies.

![Exploded view of the shaft, rotor, stator and bearing supports](exploded.webp)
![Magnets arranged around the inner rim of the printed rotor](magnets.webp)

### Winding all 36 coils

I used six parallel strands of 26 AWG magnet wire per winding. The thinner strands were flexible enough to pack into the slots by hand. I connected the three phases in a Wye configuration.

![Winding diagram showing the phase sequence around the stator](winding-plan.webp)
![Hand-wound stator and parallel strands of magnet wire](stator.webp)

## Final design & results

### Using the motor as a generator

I spun the shaft with a power drill, estimated RPM with a smartphone tachometer and measured the induced AC voltage between phases. Comparing speed with voltage gave me a Kv estimate of 443.4 RPM/V.

![Motor components laid out on the electronics test bench](bench.webp)

### What I’d change

The speed constant was higher than I intended. I suspect the rotor’s magnetic return path limited flux linkage. I’d add a steel back iron or flux ring and repeat the same test to see how Kv changes.
