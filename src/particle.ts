import {randomInt} from "./random.ts";
import { colors } from "./colors.ts";

type Vec2 = {
  x: number,
  y: number,
};

export type Particle = {
  pos: Vec2,
  vel: Vec2,
  rad: number,
  color: string
};

export function move_particle(pos: Vec2, vel: Readonly<Vec2>, dt: number): void {
  pos.x += vel.x * dt;
  pos.y += vel.y * dt;
}

export function resolve_bounds(particle: Particle,bx: Readonly<number>, by: Readonly<number>): void {
   //resolve x bounds
  if (particle.pos.x + particle.rad > bx) {
    particle.pos.x = bx - particle.rad;
    particle.vel.x *= -1;
  } else if (particle.pos.x - particle.rad < 0) {
    particle.pos.x = particle.rad;
    particle.vel.x *= -1;
  }
  
  //resolve y bounds
  if (particle.pos.y + particle.rad > by) {
    particle.pos.y = by - particle.rad;
    particle.vel.y *= -1;
  } else if (particle.pos.y - particle.rad < 0) {
    particle.pos.y = particle.rad;
    particle.vel.y *= -1;
  }
}

export function create_particle(x: number, y: number): Particle {
  const particle: Particle = {
    pos: {x: x, y: y},
    vel: {x: randomInt(-1_000, 1_000), y: randomInt(-1_000, 1_000)},
    rad: randomInt(20, 100),
    color: colors[randomInt(0, colors.length - 1)]
  }

  return particle
}
