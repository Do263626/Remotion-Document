import {
	AbsoluteFill,
	interpolate,
	Sequence,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

const Title: React.FC<{text: string}> = ({text}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const scale = spring({
		fps,
		frame,
		config: {
			damping: 200,
		},
	});

	const opacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<div
			style={{
				fontSize: 80,
				fontWeight: 'bold',
				fontFamily: 'Arial, sans-serif',
				color: 'white',
				textAlign: 'center',
				transform: `scale(${scale})`,
				opacity,
			}}
		>
			{text}
		</div>
	);
};

const AnimatedCircle: React.FC<{color: string; delay: number}> = ({
	color,
	delay,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const progress = spring({
		fps,
		frame: Math.max(0, frame - delay),
		config: {
			damping: 100,
		},
	});

	const rotation = interpolate(frame, [0, 150], [0, 360], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<div
			style={{
				width: 150,
				height: 150,
				borderRadius: '50%',
				backgroundColor: color,
				transform: `scale(${progress}) rotate(${rotation}deg)`,
				boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
			}}
		/>
	);
};

const Subtitle: React.FC<{text: string}> = ({text}) => {
	const frame = useCurrentFrame();

	const opacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const translateY = interpolate(frame, [0, 15], [30, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<div
			style={{
				fontSize: 36,
				fontFamily: 'Arial, sans-serif',
				color: 'rgba(255,255,255,0.9)',
				textAlign: 'center',
				opacity,
				transform: `translateY(${translateY}px)`,
			}}
		>
			{text}
		</div>
	);
};

export const MyComp: React.FC = () => {
	const frame = useCurrentFrame();

	const backgroundGradient = interpolate(frame, [0, 150], [0, 360], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				background: `linear-gradient(${backgroundGradient}deg, #667eea 0%, #764ba2 50%, #f093fb 100%)`,
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			{/* Animated circles in background */}
			<AbsoluteFill
				style={{
					justifyContent: 'center',
					alignItems: 'center',
					gap: 40,
					flexDirection: 'row',
					opacity: 0.3,
				}}
			>
				<AnimatedCircle color="#fff" delay={0} />
				<AnimatedCircle color="#fff" delay={10} />
				<AnimatedCircle color="#fff" delay={20} />
			</AbsoluteFill>

			{/* Main content */}
			<AbsoluteFill
				style={{
					justifyContent: 'center',
					alignItems: 'center',
					flexDirection: 'column',
					gap: 30,
				}}
			>
				<Sequence from={0}>
					<Title text="Welcome to Remotion" />
				</Sequence>

				<Sequence from={30}>
					<Subtitle text="Build videos with React" />
				</Sequence>

				<Sequence from={60}>
					<Subtitle text="Frame-by-frame rendering" />
				</Sequence>

				<Sequence from={90}>
					<Subtitle text="Powered by code" />
				</Sequence>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
