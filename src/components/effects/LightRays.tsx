"use client";

import { useEffect, useRef, useState } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

type RaysOrigin = "top-center" | "top-left" | "top-right" | "right" | "left";
type Vec2 = [number, number];
type Vec3 = [number, number, number];

type LightRaysProps = {
  raysOrigin?: RaysOrigin;
  raysColor?: string;
  raysSpeed?: number;
  lightSpread?: number;
  rayLength?: number;
  fadeDistance?: number;
  saturation?: number;
  mouseInfluence?: number;
  className?: string;
};

type Uniforms = {
  iTime: { value: number };
  iResolution: { value: Vec2 };
  rayPos: { value: Vec2 };
  rayDir: { value: Vec2 };
  raysColor: { value: Vec3 };
  raysSpeed: { value: number };
  lightSpread: { value: number };
  rayLength: { value: number };
  fadeDistance: { value: number };
  saturation: { value: number };
  mousePos: { value: Vec2 };
  mouseInfluence: { value: number };
};

const hexToRgb = (hex: string): Vec3 => {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return match ? [parseInt(match[1], 16) / 255, parseInt(match[2], 16) / 255, parseInt(match[3], 16) / 255] : [1, 1, 1];
};

const getAnchorAndDir = (origin: RaysOrigin, width: number, height: number) => {
  const outside = 0.2;
  if (origin === "top-left") return { anchor: [0, -outside * height] as Vec2, dir: [0, 1] as Vec2 };
  if (origin === "top-right") return { anchor: [width, -outside * height] as Vec2, dir: [0, 1] as Vec2 };
  if (origin === "left") return { anchor: [-outside * width, 0.5 * height] as Vec2, dir: [1, 0] as Vec2 };
  if (origin === "right") return { anchor: [(1 + outside) * width, 0.5 * height] as Vec2, dir: [-1, 0] as Vec2 };
  return { anchor: [0.5 * width, -outside * height] as Vec2, dir: [0, 1] as Vec2 };
};

export default function LightRays({
  raysOrigin = "top-center",
  raysColor = "#bfecff",
  raysSpeed = 0.35,
  lightSpread = 1.1,
  rayLength = 1.7,
  fadeDistance = 0.95,
  saturation = 0.72,
  mouseInfluence = 0.05,
  className = "",
}: LightRaysProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<Renderer | null>(null);
  const uniformsRef = useRef<Uniforms | null>(null);
  const meshRef = useRef<Mesh | null>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const animationRef = useRef<number | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    setEnabled(!reduced.matches);

    const handleChange = () => setEnabled(!reduced.matches);
    reduced.addEventListener("change", handleChange);
    return () => reduced.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!enabled || !containerRef.current) return;

    const container = containerRef.current;
    const renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 2), alpha: true });
    rendererRef.current = renderer;
    const gl = renderer.gl;
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    container.appendChild(gl.canvas);

    const vertex = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

    const fragment = `precision highp float;
uniform float iTime;
uniform vec2 iResolution;
uniform vec2 rayPos;
uniform vec2 rayDir;
uniform vec3 raysColor;
uniform float raysSpeed;
uniform float lightSpread;
uniform float rayLength;
uniform float fadeDistance;
uniform float saturation;
uniform vec2 mousePos;
uniform float mouseInfluence;
varying vec2 vUv;

float rayStrength(vec2 source, vec2 refDir, vec2 coord, float seedA, float seedB, float speed) {
  vec2 sourceToCoord = coord - source;
  vec2 dirNorm = normalize(sourceToCoord);
  vec2 mouseDirection = normalize((mousePos * iResolution.xy) - source);
  vec2 finalDir = normalize(mix(refDir, mouseDirection, mouseInfluence));
  float cosAngle = dot(dirNorm, finalDir);
  float spreadFactor = pow(max(cosAngle, 0.0), 1.0 / max(lightSpread, 0.001));
  float distance = length(sourceToCoord);
  float maxDistance = iResolution.x * rayLength;
  float lengthFalloff = clamp((maxDistance - distance) / maxDistance, 0.0, 1.0);
  float fadeFalloff = clamp((iResolution.x * fadeDistance - distance) / (iResolution.x * fadeDistance), 0.45, 1.0);
  float base = clamp((0.45 + 0.15 * sin(cosAngle * seedA + iTime * speed)) + (0.28 + 0.18 * cos(-cosAngle * seedB + iTime * speed)), 0.0, 1.0);
  return base * lengthFalloff * fadeFalloff * spreadFactor;
}

void main() {
  vec2 coord = vec2(gl_FragCoord.x, iResolution.y - gl_FragCoord.y);
  vec4 rays1 = vec4(1.0) * rayStrength(rayPos, rayDir, coord, 36.2214, 21.11349, 1.4 * raysSpeed);
  vec4 rays2 = vec4(1.0) * rayStrength(rayPos, rayDir, coord, 22.3991, 18.0234, 1.05 * raysSpeed);
  vec4 color = rays1 * 0.45 + rays2 * 0.34;
  float brightness = 1.0 - (coord.y / iResolution.y);
  color.r *= 0.12 + brightness * 0.74;
  color.g *= 0.34 + brightness * 0.58;
  color.b *= 0.58 + brightness * 0.45;
  float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
  color.rgb = mix(vec3(gray), color.rgb, saturation) * raysColor;
  gl_FragColor = color;
}`;

    const uniforms: Uniforms = {
      iTime: { value: 0 },
      iResolution: { value: [1, 1] },
      rayPos: { value: [0, 0] },
      rayDir: { value: [0, 1] },
      raysColor: { value: hexToRgb(raysColor) },
      raysSpeed: { value: raysSpeed },
      lightSpread: { value: lightSpread },
      rayLength: { value: rayLength },
      fadeDistance: { value: fadeDistance },
      saturation: { value: saturation },
      mousePos: { value: [0.5, 0.5] },
      mouseInfluence: { value: mouseInfluence },
    };

    uniformsRef.current = uniforms;
    meshRef.current = new Mesh(gl, { geometry: new Triangle(gl), program: new Program(gl, { vertex, fragment, uniforms }) });

    const updatePlacement = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      renderer.setSize(width, height);
      const dpr = renderer.dpr;
      uniforms.iResolution.value = [width * dpr, height * dpr];
      const { anchor, dir } = getAnchorAndDir(raysOrigin, width * dpr, height * dpr);
      uniforms.rayPos.value = anchor;
      uniforms.rayDir.value = dir;
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: (event.clientX - rect.left) / rect.width,
        y: (event.clientY - rect.top) / rect.height,
      };
    };

    const loop = (time: number) => {
      const mesh = meshRef.current;
      if (!mesh) return;

      uniforms.iTime.value = time * 0.001;
      uniforms.mousePos.value = [mouseRef.current.x, mouseRef.current.y];
      renderer.render({ scene: mesh });
      animationRef.current = requestAnimationFrame(loop);
    };

    updatePlacement();
    window.addEventListener("resize", updatePlacement);
    window.addEventListener("mousemove", handleMouseMove);
    animationRef.current = requestAnimationFrame(loop);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", updatePlacement);
      window.removeEventListener("mousemove", handleMouseMove);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      gl.canvas.remove();
      rendererRef.current = null;
      uniformsRef.current = null;
      meshRef.current = null;
    };
  }, [enabled, fadeDistance, lightSpread, mouseInfluence, rayLength, raysColor, raysOrigin, raysSpeed, saturation]);

  return <div ref={containerRef} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true" />;
}
