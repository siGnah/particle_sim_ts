import {type Particle} from "./particle.ts";

export function draw_particle(particle: Readonly<Particle>, ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.arc(particle.pos.x, particle.pos.y, particle.rad, 0, 2 * Math.PI);
  ctx.fillStyle = particle.color;
  ctx.fill();
}

