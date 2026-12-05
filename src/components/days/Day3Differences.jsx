import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, CheckCircle2, Eye } from 'lucide-react'
import collageImage from '@/assets/collage.png'
import CakeAnimation from '@/components/CakeAnimation'

const DIFFERENCES = [
	{ x: 15, y: 12, radius: 28 },
	{ x: 72, y: 18, radius: 26 },
	{ x: 40, y: 50, radius: 30 },
	{ x: 80, y: 55, radius: 25 },
	{ x: 25, y: 85, radius: 28 },
]

const Day3Differences = ({ onComplete, isCompleted: alreadyCompleted }) => {
	const [found, setFound] = useState([])
	const [completed, setCompleted] = useState(alreadyCompleted)
	const [showHint, setShowHint] = useState(false)
	const imageRef = useRef(null)

	const handleClick = (e) => {
		if (completed) return

		const rect = imageRef.current.getBoundingClientRect()
		const x = ((e.clientX - rect.left) / rect.width) * 100
		const y = ((e.clientY - rect.top) / rect.height) * 100

		for (let i = 0; i < DIFFERENCES.length; i++) {
			if (found.includes(i)) continue
			const diff = DIFFERENCES[i]
			const dist = Math.sqrt((x - diff.x) ** 2 + (y - diff.y) ** 2)
			if (dist < diff.radius / 2.5) {
				const newFound = [...found, i]
				setFound(newFound)
				if (newFound.length === DIFFERENCES.length) {
					setCompleted(true)
					onComplete()
				}
				return
			}
		}
	}

	return (
		<div className='flex flex-col items-center'>
			<motion.div
				className='text-center mb-6 max-w-md'
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
			>
				<div className='w-16 h-16 rounded-2xl bg-navy/10 flex items-center justify-center mx-auto mb-4'>
					<Search size={28} className='text-navy' />
				</div>
				<h3 className='text-2xl font-hand font-bold text-ink mb-2'>Find the Differences</h3>
				<p className='text-ink-muted text-sm'>
					Look carefully at this photo and find the {DIFFERENCES.length} hidden spots.
					Click on them when you find them!
				</p>
			</motion.div>

			<div className='flex items-center gap-3 mb-4'>
				<span className='text-sm text-ink-muted'>{found.length} / {DIFFERENCES.length} found</span>
				{!completed && (
					<button
						onClick={() => setShowHint(!showHint)}
						className='text-xs text-ink-muted hover:text-navy flex items-center gap-1 transition-colors'
					>
						<Eye size={12} /> {showHint ? 'Hide hints' : 'Show hints'}
					</button>
				)}
			</div>

			<div className='flex gap-2 mb-6'>
				{DIFFERENCES.map((_, i) => (
					<div
						key={i}
						className={`w-3 h-3 rounded-full transition-all duration-300 ${
							found.includes(i) ? 'bg-navy scale-110' : 'bg-ink/10'
						}`}
					/>
				))}
			</div>

			<motion.div
				className='relative w-full max-w-md aspect-[4/5] rounded-2xl overflow-hidden border border-ink/10 cursor-crosshair shadow-sm'
				initial={{ opacity: 0, scale: 0.98 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ delay: 0.2 }}
				onClick={handleClick}
				ref={imageRef}
			>
				<img
					src={collageImage}
					alt='Find the differences'
					className='w-full h-full object-cover'
				/>

				{DIFFERENCES.map((diff, i) => (
					<AnimatePresence key={i}>
						{found.includes(i) && (
							<motion.div
								className='absolute'
								style={{
									left: `${diff.x}%`,
									top: `${diff.y}%`,
									transform: 'translate(-50%, -50%)',
								}}
								initial={{ scale: 0, opacity: 0 }}
								animate={{ scale: 1, opacity: 1 }}
								transition={{ type: 'spring', stiffness: 500 }}
							>
								<div className='w-10 h-10 rounded-full border-2 border-navy bg-navy/20 flex items-center justify-center'>
									<CheckCircle2 size={18} className='text-navy' />
								</div>
							</motion.div>
						)}
						{showHint && !found.includes(i) && !completed && (
							<motion.div
								className='absolute'
								style={{
									left: `${diff.x}%`,
									top: `${diff.y}%`,
									transform: 'translate(-50%, -50%)',
								}}
								initial={{ opacity: 0 }}
								animate={{ opacity: 0.5 }}
							>
								<div className='w-8 h-8 rounded-full border border-dashed border-navy/40 animate-pulse' />
							</motion.div>
						)}
					</AnimatePresence>
				))}

				<AnimatePresence>
					{completed && (
						<motion.div
							className='absolute inset-0 bg-bg/60 backdrop-blur-sm flex items-center justify-center'
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.3 }}
						>
							<motion.div
								className='text-center'
								initial={{ scale: 0.8, opacity: 0 }}
								animate={{ scale: 1, opacity: 1 }}
								transition={{ delay: 0.5, type: 'spring' }}
							>
								<CakeAnimation />
								<p className='text-ink font-hand text-2xl font-bold mt-4'>You found them all!</p>
								<p className='text-ink-muted text-sm mt-1'>You really know us well</p>
							</motion.div>
						</motion.div>
					)}
				</AnimatePresence>
			</motion.div>
		</div>
	)
}

export default Day3Differences
