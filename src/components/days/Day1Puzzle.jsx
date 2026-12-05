import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import puzzleImage from '@/assets/collage.png'
import CakeAnimation from '@/components/CakeAnimation'

const GRID_COLS = 3
const GRID_ROWS = 4
const TOTAL_PIECES = GRID_COLS * GRID_ROWS

function shuffle(arr) {
	const a = [...arr]
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]]
	}
	return a
}

const Day1Puzzle = ({ onComplete, isCompleted: alreadyCompleted }) => {
	const [pieces, setPieces] = useState(() => shuffle([...Array(TOTAL_PIECES)].map((_, i) => i)))
	const [selected, setSelected] = useState(null)
	const [completed, setCompleted] = useState(alreadyCompleted)
	const [imageLoaded, setImageLoaded] = useState(false)
	const [imgSize, setImgSize] = useState(null)
	const containerRef = useRef(null)

	const isSolved = useCallback((p) => p.every((v, i) => v === i), [])

	const handlePieceClick = (index) => {
		if (completed) return

		if (selected === null) {
			setSelected(index)
		} else {
			const newPieces = [...pieces];
			[newPieces[selected], newPieces[index]] = [newPieces[index], newPieces[selected]]
			setPieces(newPieces)
			setSelected(null)

			if (isSolved(newPieces)) {
				setCompleted(true)
				onComplete()
			}
		}
	}

	const handleReset = () => {
		setPieces(shuffle([...Array(TOTAL_PIECES)].map((_, i) => i)))
		setSelected(null)
		setCompleted(false)
	}

	useEffect(() => {
		const img = new Image()
		img.onload = () => {
			setImgSize({ w: img.naturalWidth, h: img.naturalHeight })
			setImageLoaded(true)
		}
		img.src = puzzleImage
	}, [])

	const correctCount = pieces.filter((v, i) => v === i).length
	const aspectRatio = imgSize ? `${imgSize.w}/${imgSize.h}` : '4/5'

	return (
		<div className='flex flex-col items-center'>
			<p className='text-ink-soft text-base text-center mb-2 max-w-md font-hand'>
				Un collage de nosotros para ti, con mucho amorr
			</p>
			<p className='text-ink-muted text-sm text-center mb-6 max-w-md'>
				Ordena las piezas para revelar la foto. Toca dos piezas para intercambiarlas.
			</p>

			{!completed && (
				<div className='flex items-center gap-4 mb-4'>
					<span className='text-xs text-ink-muted'>{correctCount}/{TOTAL_PIECES} correctas</span>
					<button
						onClick={handleReset}
						className='text-xs text-ink-muted hover:text-navy flex items-center gap-1 transition-colors'
					>
						<RotateCcw size={12} /> Mezclar
					</button>
				</div>
			)}

			<div
				ref={containerRef}
				className='relative w-full max-w-md rounded-2xl overflow-hidden border border-ink/10 bg-bg-card shadow-sm'
				style={{ aspectRatio }}
			>
				{imageLoaded && (
					<div
						className='w-full h-full gap-[1px]'
						style={{
							display: 'grid',
							gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`,
							gridTemplateRows: `repeat(${GRID_ROWS}, 1fr)`,
						}}
					>
						{pieces.map((pieceIndex, gridPos) => {
							const srcCol = pieceIndex % GRID_COLS
							const srcRow = Math.floor(pieceIndex / GRID_COLS)
							const isCorrect = pieceIndex === gridPos
							const isSelected = selected === gridPos

							return (
								<motion.div
									key={gridPos}
									className='relative cursor-pointer overflow-hidden'
									style={{
										backgroundImage: `url(${puzzleImage})`,
										backgroundSize: `${GRID_COLS * 100}% ${GRID_ROWS * 100}%`,
										backgroundPosition: `${srcCol * (100 / (GRID_COLS - 1))}% ${srcRow * (100 / (GRID_ROWS - 1))}%`,
									}}
									onClick={() => handlePieceClick(gridPos)}
									whileHover={!completed ? { scale: 1.05, zIndex: 10 } : {}}
									whileTap={!completed ? { scale: 0.95 } : {}}
									layout
									transition={{ type: 'spring', stiffness: 300, damping: 25 }}
								>
									<div className={`absolute inset-0 transition-all duration-200 ${
										isSelected
											? 'ring-2 ring-navy ring-inset bg-navy/10'
											: isCorrect && !completed
												? 'ring-1 ring-green-500/30 ring-inset'
												: 'hover:ring-1 hover:ring-ink/20 ring-inset'
									}`} />
								</motion.div>
							)
						})}
					</div>
				)}

				<AnimatePresence>
					{completed && (
						<motion.div
							className='absolute inset-0 flex items-center justify-center'
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.5 }}
						>
							<div
								className='absolute inset-0'
								style={{
									backgroundImage: `url(${puzzleImage})`,
									backgroundSize: 'cover',
									backgroundPosition: 'center',
								}}
							/>
						</motion.div>
					)}
				</AnimatePresence>
			</div>

			<AnimatePresence>
				{completed && (
					<motion.div
						className='mt-8 flex flex-col items-center'
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.8 }}
					>
						<CakeAnimation />
						<p className='text-ink-soft text-sm max-w-sm font-hand text-center mt-4'>
							Cada pieza de nosotros encaja perfecto, bonito verdadd? Esto es solo el comienzo de tus sorpresas...
						</p>
						<button
							onClick={handleReset}
							className='mt-4 px-6 py-2 border border-navy/20 text-navy/60 hover:text-navy hover:border-navy/40 font-hand text-base rounded-full transition-colors'
						>
							Rehacer
						</button>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

export default Day1Puzzle
