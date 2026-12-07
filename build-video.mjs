#!/usr/bin/env node
// build-video.mjs — builds Astral Age, the 48-second pilot video, from the
// eight original stills in frames/ and a synthesised ambient pad.
//
//   node build-video.mjs
//
// Outputs (in this directory):
//   audio.m4a   — 48 s original ambient pad, synthesised with ffmpeg only
//   video.mp4   — 1080x1920, 30 fps, H.264 + AAC, 8 shots x 6 s, Ken Burns
//   keyframes.jpg — the judge's sheet, made with the kit's exact commands
//
// Every still is an original image made for this entry in this session.
// The audio is layered sine pads only — no borrowed music, no samples.
// Each shot plays for six full seconds with a slow zoom/pan, so every
// keyframe still is a frame of a shot that plays, never a flash.

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const SHOT_SECONDS = 6;
const SHOTS = 8;
const FPS = 30;
const FRAMES_PER_SHOT = SHOT_SECONDS * FPS; // 180
const WIDTH = 1080;
const HEIGHT = 1920;

function run(cmd, args, opts = {}) {
  console.log(`$ ${cmd} ${args.join(" ")}`);
  execFileSync(cmd, args, { stdio: "inherit", cwd: ROOT, ...opts });
}

function runShell(script) {
  console.log(`$ ${script.split("\n")[0]} ...`);
  execFileSync("sh", ["-c", script], { stdio: "inherit", cwd: ROOT });
}

// ---------------------------------------------------------------- audio
// A slow New Age pad: A-minor chord (A1/A2/E3/A3/E4/A4) as pure sines with
// long fades in and out, a gentle tremolo shimmer on the top voices, and a
// low-pass to keep it soft. 48 seconds, AAC.
function buildAudio() {
  const voices = [
    { freq: 55.0, vol: 0.2 },
    { freq: 110.0, vol: 0.24 },
    { freq: 164.81, vol: 0.2 },
    { freq: 220.0, vol: 0.16 },
    { freq: 329.63, vol: 0.1, tremolo: 0.15 },
    { freq: 440.0, vol: 0.06, tremolo: 0.2 },
    { freq: 880.0, vol: 0.035, tremolo: 0.12 },
  ];
  const inputs = [];
  const filters = [];
  voices.forEach((v, i) => {
    inputs.push("-f", "lavfi", "-i", `sine=frequency=${v.freq}:duration=48`);
    let chain = `[${i}]volume=${v.vol}`;
    if (v.tremolo) chain += `,tremolo=f=${v.tremolo}:d=0.4`;
    chain += `,afade=t=in:st=0:d=8,afade=t=out:st=40:d=8[v${i}]`;
    filters.push(chain);
  });
  const mix = voices.map((_, i) => `[v${i}]`).join("");
  const fc = `${filters.join(";")};${mix}amix=inputs=${voices.length}:normalize=0,lowpass=f=1500,volume=0.55[aout]`;
  run("ffmpeg", [
    "-y", ...inputs,
    "-filter_complex", fc,
    "-map", "[aout]",
    "-t", "48",
    "-c:a", "aac", "-b:a", "128k",
    join(ROOT, "audio.m4a"),
  ]);
}

// ---------------------------------------------------------------- video
// Ken Burns per shot, alternating zoom-in / zoom-out with a slow drift, so
// the still moves for its whole six seconds.
function zoompanFor(shot) {
  const zoomIn = shot % 2 === 1; // shots 1,3,5,7 zoom in; 2,4,6,8 zoom out
  const z = zoomIn
    ? `1+0.0004*on`
    : `1.08-0.0004*on`;
  const drift = shot % 2 === 1 ? `+on*0.15` : `-on*0.15`;
  return (
    `scale=1152:2048,` +
    `zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)${drift}'` +
    `:d=${FRAMES_PER_SHOT}:s=${WIDTH}x${HEIGHT}:fps=${FPS},` +
    `format=yuv420p,settb=AVTB`
  );
}

function buildVideo() {
  const inputs = [];
  const filters = [];
  for (let i = 1; i <= SHOTS; i++) {
    const frame = join(ROOT, "frames", `shot-${i}.png`);
    if (!existsSync(frame)) throw new Error(`missing frame: ${frame}`);
    inputs.push("-i", frame);
    filters.push(`[${i - 1}:v]${zoompanFor(i)}[v${i - 1}]`);
  }
  inputs.push("-i", join(ROOT, "audio.m4a"));
  const joinFilter = Array.from({ length: SHOTS }, (_, i) => `[v${i}]`).join("") +
    `concat=n=${SHOTS}:v=1:a=0[v]`;
  filters.push(joinFilter);
  run("ffmpeg", [
    "-y", ...inputs,
    "-filter_complex", filters.join(";"),
    "-map", "[v]",
    "-map", `${SHOTS}:a`,
    "-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p",
    "-r", String(FPS),
    "-c:a", "aac", "-b:a", "128k",
    "-t", "48",
    join(ROOT, "video.mp4"),
  ]);
}

// ------------------------------------------------------------- keyframes
// The kit's exact commands — do not improvise the layout or size.
function buildKeyframes() {
  runShell(`cd ${JSON.stringify(ROOT)} && D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 video.mp4) && for i in 0 1 2 3 4 5 6 7; do T=$(awk -v i=$i -v d="$D" 'BEGIN { printf "%.3f", (i + 0.5) * d / 8 }'); ffmpeg -v error -y -ss "$T" -i video.mp4 -frames:v 1 -vf "scale=248:441:force_original_aspect_ratio=decrease,pad=248:441:(ow-iw)/2:(oh-ih)/2:black" still-$i.png; done && ffmpeg -v error -y -i still-%d.png -vf "tile=4x2:padding=4:color=black" -frames:v 1 -q:v 3 keyframes.jpg`);
}

buildAudio();
buildVideo();
buildKeyframes();
console.log("done: video.mp4 + keyframes.jpg");
