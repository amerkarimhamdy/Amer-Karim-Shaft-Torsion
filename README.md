# Amer Karim — Shaft Torsion (اللي في الأعمدة)

An Arabic strength-of-materials page: the shear stress a shaft carries under a torque, the smallest diameter that holds an allowed stress, and the angle a shaft twists through over its length. Clutch Torque and Chain Drives produce the torque; this page is what the shaft does with it.

Live page: https://amerkarimhamdy.github.io/Amer-Karim-Shaft-Torsion/

## What it does

**Card 1 — shear stress from the torque.** With torque T, radius r and polar second moment J = πd⁴/32 for a solid shaft,

    τ = T r / J = 16T / (π d³)

The page reports the stress at the surface, the polar moment and the radius. 300 N·m on a 40 mm shaft gives 23.87 MPa and J = 2.5133 × 10⁻⁷ m⁴.

**Card 2 — the diameter for an allowed stress.** Turned round,

    d = (16T / (π τ_allow))^(1/3)

At 300 N·m and 40 MPa the answer is 33.68 mm, and putting that diameter back into card one returns exactly 40 MPa.

**Card 3 — the angle of twist.** Over a length L in a material of shear modulus G,

    θ = T L / (G J)

The default 300 N·m, 1.2 m, 40 mm and 80 GPa gives 0.0179 rad, which is 1.026°.

## Refusals (all in Arabic)

- A torque, a diameter, an allowed stress, a length or a shear modulus of zero or less.
- Anything that is not a number.

## Limits

- A solid circular shaft only. A hollow shaft needs its own polar moment π(dₒ⁴ − dᵢ⁴)/32, and the page does not offer it.
- Pure torsion, no other load. No bending, no axial force, no combined stress, no fatigue and no stress concentration at a keyway or a shoulder.
- Elastic only. The page does not check that the shear stress stays below yield, and it does not give a plastic torque.
- One material, one span, constant section. A stepped shaft or several torques along the length needs each span worked out and added, and the twist accumulates.
- No shaft standard and no safety factor: the allowed stress is an input, and the page does not know whether 40 MPa is right for the steel in hand.
- The angle of twist is the elastic one at the stated torque. It does not include the wind-up of a coupling, and it is not a critical-speed or vibration check.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.