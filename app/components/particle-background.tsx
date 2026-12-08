"use client";

interface Particle {
	width: number;
	height: number;
	top: string;
	left: string;
	animation: string;
	opacity: number;
}

function seededRandom(seed: number) {
	const x = Math.sin(seed * 9999.1) * 10000;
	return x - Math.floor(x);
}

const PARTICLES: Particle[] = Array.from({ length: 200 }, (_, i) => ({
	width: 2 + seededRandom(i * 5 + 1) * 5,
	height: 2 + seededRandom(i * 5 + 2) * 5,
	top: `${seededRandom(i * 5 + 3) * 100}%`,
	left: `${seededRandom(i * 5 + 4) * 100}%`,
	animation: `particleMove ${2 + seededRandom(i * 5 + 5) * 5}s infinite linear`,
	opacity: seededRandom(i * 5 + 6),
}));

export default function ParticleBackground() {
	return (
		<div className="fixed inset-0 -z-10 h-full w-full bg-black overflow-hidden">
			<div className="absolute inset-0 -z-10 h-full w-full [background:radial-gradient(25%_25%_at_10%_10%,#ffffff_0%,#ffffff_40%,#1a1a1a_100%)]"></div>

			{PARTICLES.map((particle, index) => (
				<div
					key={index}
					style={{
						width: `${particle.width}px`,
						height: `${particle.height}px`,
						top: particle.top,
						left: particle.left,
						animation: particle.animation,
						opacity: particle.opacity,
					}}
					className="absolute bg-white rounded-full"
				/>
			))}

			<style jsx>{`
				@keyframes particleMove {
					0% {
						transform: translate(0, 0);
					}
					50% {
						transform: translate(6px, -6px);
					}
					100% {
						transform: translate(0, 0);
					}
				}
			`}</style>
		</div>
	);
}
