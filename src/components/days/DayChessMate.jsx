import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import CakeAnimation from '@/components/CakeAnimation'

const INITIAL_BOARD = [
	['r','n','b','q','k','b','n','r'],
	['p','p','p','p','p','p','p','p'],
	['' ,'' ,'' ,'' ,'' ,'' ,'' ,''],
	['' ,'' ,'' ,'' ,'' ,'' ,'' ,''],
	['' ,'' ,'' ,'' ,'' ,'' ,'' ,''],
	['' ,'' ,'' ,'' ,'' ,'' ,'' ,''],
	['P','P','P','P','P','P','P','P'],
	['R','N','B','Q','K','B','N','R'],
]

const PIECE_MAP = {
	K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙',
	k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟',
}

const isWhite = (p) => p === p.toUpperCase() && p !== ''

const HEARTS = Array.from({ length: 14 }, (_, i) => ({
	id: i,
	x: Math.random() * 100,
	delay: Math.random() * 1.5,
	dur: 3 + Math.random() * 3,
	size: 14 + Math.random() * 14,
	emoji: ['❤️', '🤍', '♟️', '💗', '🩷'][i % 5],
}))

const DayChessMate = ({ onComplete, isCompleted }) => {
	const [board, setBoard] = useState(INITIAL_BOARD.map(r => [...r]))
	const [selected, setSelected] = useState(null)
	const [revealed, setRevealed] = useState(isCompleted)

	useEffect(() => {
		if (revealed && !isCompleted) onComplete()
	}, [revealed, isCompleted, onComplete])

	const handleCell = (row, col) => {
		if (revealed) return

		if (selected) {
			const [sr, sc] = selected
			if (sr === row && sc === col) {
				setSelected(null)
				return
			}
			const newBoard = board.map(r => [...r])
			newBoard[row][col] = newBoard[sr][sc]
			newBoard[sr][sc] = ''
			setBoard(newBoard)
			setSelected(null)
			setTimeout(() => setRevealed(true), 400)
		} else {
			if (board[row][col]) setSelected([row, col])
		}
	}

	const reset = () => {
		setBoard(INITIAL_BOARD.map(r => [...r]))
		setSelected(null)
		setRevealed(false)
		try { localStorage.removeItem('bday-chess') } catch {}
	}

	return (
		<div className='flex flex-col items-center'>
			{/* Header */}
			<motion.div className='text-center mb-6' initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
				<div className='text-5xl mb-3'>♟️</div>
				<h3 className='text-2xl font-hand font-bold text-navy mb-1'>Una partida especial</h3>
				{!revealed && (
					<p className='text-ink-muted text-sm font-hand'>Mueve una pieza...</p>
				)}
			</motion.div>

			{/* Chess board */}
			<AnimatePresence>
				{!revealed && (
					<motion.div
						className='mb-6'
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4 } }}
						transition={{ delay: 0.1 }}
					>
						<div className='inline-grid grid-cols-8 border-2 border-navy/30 rounded-lg overflow-hidden shadow-lg'>
							{board.flatMap((row, ri) =>
								row.map((piece, ci) => {
									const isDark = (ri + ci) % 2 === 1
									const isSelected = selected && selected[0] === ri && selected[1] === ci
									return (
										<div
											key={`${ri}-${ci}`}
											onClick={() => handleCell(ri, ci)}
											className={cn(
												'w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center cursor-pointer transition-all select-none',
												isDark ? 'bg-navy/20' : 'bg-bg-card',
												isSelected && 'ring-2 ring-accent ring-inset bg-accent/20',
												piece && !isSelected && 'hover:bg-accent/10'
											)}
										>
											{piece && (
												<motion.span
													className={cn(
														'text-2xl sm:text-3xl',
														isWhite(piece) ? 'drop-shadow-sm' : ''
													)}
													layoutId={`piece-${ri}-${ci}`}
												>
													{PIECE_MAP[piece]}
												</motion.span>
											)}
										</div>
									)
								})
							)}
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Floating hearts */}
			{revealed && (
				<div className='fixed inset-0 pointer-events-none overflow-hidden z-40'>
					{HEARTS.map(h => (
						<motion.span
							key={h.id}
							className='absolute select-none'
							style={{ left: `${h.x}%`, fontSize: h.size, bottom: -30 }}
							initial={{ y: 0, opacity: 1 }}
							animate={{ y: '-110vh', opacity: [1, 1, 0] }}
							transition={{ delay: h.delay, duration: h.dur, ease: 'easeOut', repeat: Infinity, repeatDelay: h.dur * 0.5 }}
						>
							{h.emoji}
						</motion.span>
					))}
				</div>
			)}

			{/* Reveal animation */}
			<AnimatePresence>
				{revealed && (
					<motion.div
						className='flex flex-col items-center text-center relative z-10'
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.5 }}
					>
						{/* Red card */}
						<motion.div
							className='bg-red-500 rounded-3xl p-8 sm:p-12 shadow-2xl max-w-sm w-full mb-8 relative overflow-hidden'
							initial={{ scale: 0, rotate: -10 }}
							animate={{ scale: 1, rotate: 0 }}
							transition={{ type: 'spring', stiffness: 150, damping: 15, delay: 0.2 }}
						>
							<motion.p
								className='text-white/90 text-2xl sm:text-3xl font-hand font-bold leading-tight mb-1'
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.6 }}
							>
								You're my
							</motion.p>
							<motion.p
								className='text-white text-4xl sm:text-5xl font-display italic font-bold mb-2'
								initial={{ opacity: 0, scale: 0.5 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ type: 'spring', delay: 0.8 }}
							>
								perfect
							</motion.p>
							<motion.p
								className='text-white/90 text-2xl sm:text-3xl font-hand font-bold mb-4'
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 1 }}
							>
								mate
							</motion.p>

							{/* Heart */}
							<motion.div
								className='text-white text-2xl mb-4'
								initial={{ scale: 0 }}
								animate={{ scale: [0, 1.3, 1] }}
								transition={{ delay: 1.2, duration: 0.5 }}
							>
								🤍
							</motion.div>

							{/* Chess pieces */}
							<div className='flex items-end justify-center gap-6'>
								<motion.span
									className='text-6xl sm:text-7xl drop-shadow-lg'
									initial={{ x: -80, opacity: 0 }}
									animate={{ x: 0, opacity: 1 }}
									transition={{ type: 'spring', delay: 1.4 }}
								>
									♚
								</motion.span>
								<motion.span
									className='text-6xl sm:text-7xl drop-shadow-lg'
									style={{ color: '#fff' }}
									initial={{ x: 80, opacity: 0 }}
									animate={{ x: 0, opacity: 1 }}
									transition={{ type: 'spring', delay: 1.4 }}
								>
									♛
								</motion.span>
							</div>
						</motion.div>

						{/* Cake */}
						<motion.div
							initial={{ scale: 0 }}
							animate={{ scale: 1 }}
							transition={{ type: 'spring', delay: 1.8 }}
						>
							<CakeAnimation />
						</motion.div>

						<motion.button
							onClick={reset}
							className='mt-6 px-6 py-2 border border-navy/20 text-navy/60 hover:text-navy hover:border-navy/40 font-hand text-base rounded-full transition-colors'
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 2.2 }}
						>
							Volver a jugar
						</motion.button>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

export default DayChessMate
