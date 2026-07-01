# Shake

## Interaction Model

- a composable wrapper that shakes its children on demand
- trigger imperatively: hold a ref, call `ref.current?.shake()` on a rejected action (wrong password, invalid submit)
- re-triggerable: drops the `animate-shake` class then re-adds it next frame, so it restarts even mid-shake
- self-cleans on `animationend` so the element doesn't stay in the shaking class
- keyframe `shake` + easing `cubic-bezier(0.36, 0.07, 0.19, 0.97)` live in `tailwind.config.js`
