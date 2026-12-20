---
category: Pneumatic gripping · RoBIM Technologies
tools: DFMA, FEA, Waterjet cutting, Machining
---

# Fixed-jaw pneumatic parallel gripper

I designed and built a 1,200 N pneumatic gripper with a 4-inch stroke for handling timber framing components.

![A machined gripper component showing the drilled hole pattern](jaw.webp)

## The task

The robot had to pick up framing lumber even when the jaws closed away from the centre of the piece. An off-centre pickup puts a moment on the gripper, so I needed to check both clamping force and resistance to rotation.

## Design process

### Reducing weight

I used finite element analysis and topology optimization to look for material I could remove while keeping the load-bearing parts strong enough.

- [Identify the component you analysed and the load case you used.]
- [Explain one change you made to the geometry after seeing the results.]

### Making the prototype

I designed the components around the fabrication methods available in our shop. I cut the profiles by waterjet, then drilled and tapped the mounting holes.

[Explain how you located the part in the vise and which hole or alignment mattered most to the jaw motion.]

![A gripper plate secured in a vise under the drill press](drill-press.webp)

### Checking an off-centre grip

I tested the clamping force needed to hold the lumber and checked how the gripper resisted the moment from an off-centre load.

- [Give the workpiece weight, pickup offset and air pressure.]
- [Describe how you detected slip or rotation and what happened as you changed the pressure.]

## Final design & results

The prototype cost less than $600 in direct costs. I integrated the gripper with the framing nailer on the same robot wrist. The clip shows the assembly moving along a wall frame.

- Design clamping force of 1,200 N
- Jaw travel of 4 inches
- [Add the heaviest off-centre pickup you verified and the distance from the centre of mass.]

[Watch the gripper and nailer move together on the robot wrist](../framing-test.mp4)
