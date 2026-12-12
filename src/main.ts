import * as particle from "./particle.ts";
import {draw_particle} from "./renderer.ts";
import { background} from "./colors.ts";

const canvas = document.querySelector("canvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;

function main(): void {
  let particles: particle.Particle[] = [];
 
  //on click
  canvas.addEventListener("click", (event: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const p: particle.Particle = particle.create_particle(x, y);
    particles.push(p);
    
  });

  //loop
  let last_time = window.performance.now();
  window.requestAnimationFrame(
    function draw(): void {
      //calculate delta time
      let now = window.performance.now();

      let dt = (now - last_time) / 1_000
      last_time = now;

      //update
      for (let p of particles) {
        particle.resolve_bounds(p, 800, 600);
        particle.move_particle(p.pos, p.vel, dt);
      }
      
      ctx.fillStyle = background
      ctx.fillRect(0, 0, 800, 600);

      //draw
      for (const p of particles) {
        draw_particle(p, ctx);
      }

      window.requestAnimationFrame(draw);
    }
  );

}


main();
