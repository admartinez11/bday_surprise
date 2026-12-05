import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Mail, MailOpen, PartyPopper } from 'lucide-react'
import { BIRTHDAY_LETTER } from '@/data/content'
import birthdayKid from '@/assets/birthday-kid.png'

const Candle = ({ lit, onClick, index }) => (
	<motion.div
		className='flex flex-col items-center cursor-pointer'
		onClick={onClick}
		whileHover={{ scale: 1.1 }}
		whileTap={{ scale: 0.9 }}
		initial={{ opacity: 0, y: 10 }}
		animate={{ opacity: 1, y: 0 }}
		transition={{ delay: index * 0.05 }}
	>
		<AnimatePresence>
			{lit && (
				<motion.div
					className='w-3 h-5 mb-0.5 relative'
					initial={{ opacity: 0, scale: 0 }}
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0, scale: 0, transition: { duration: 0.2 } }}
				>
					<div className='absolute inset-0 bg-gradient-to-t from-orange-400 via-yellow-400 to-yellow-200 rounded-full animate-pulse' />
					<div className='absolute -inset-1 bg-yellow-300/30 rounded-full blur-sm' />
				</motion.div>
			)}
		</AnimatePresence>
		<div className='w-2 h-8 bg-gradient-to-b from-[#5b8abf] to-[#4a7aaf] rounded-t-sm' />
	</motion.div>
)

const Cake = ({ candles, onBlowCandle }) => (
	<div className='flex flex-col items-center'>
		<div className='flex gap-1.5 mb-1'>
			{candles.map((lit, i) => (
				<Candle key={i} lit={lit} onClick={() => onBlowCandle(i)} index={i} />
			))}
		</div>

		<div className='relative flex flex-col items-center'>
			<div className='w-52 h-8 bg-gradient-to-b from-pink-200 to-pink-300 rounded-t-lg border-t-4 border-pink-100' />
			<div className='w-56 h-10 bg-gradient-to-b from-white to-gray-50 rounded-sm flex items-center justify-center border border-ink/5'>
				<span className='text-navy text-xs font-hand text-sm font-bold tracking-wider'>FELIZ CUMPLE</span>
			</div>
			<div className='w-52 h-8 bg-gradient-to-b from-[#5b8abf] to-[#4a7aaf] rounded-b-lg' />
			<div className='w-48 h-3 bg-ink/5 rounded-full mt-1 blur-sm' />
		</div>
	</div>
)

const Day5Birthday = ({ onComplete, isCompleted: alreadyCompleted }) => {
	const [candles, setCandles] = useState(Array(7).fill(true))
	const [cakeCompleted, setCakeCompleted] = useState(alreadyCompleted)
	const [showLetter, setShowLetter] = useState(false)
	const [envelopeOpen, setEnvelopeOpen] = useState(false)
	const [showConfetti, setShowConfetti] = useState(false)

	const handleBlowCandle = (index) => {
		if (!candles[index]) return
		const newCandles = [...candles]
		newCandles[index] = false
		setCandles(newCandles)

		if (newCandles.every(c => !c)) {
			setCakeCompleted(true)
			setShowConfetti(true)
			if (!alreadyCompleted) onComplete()
			setTimeout(() => setShowConfetti(false), 3000)
		}
	}

	const handleEnvelopeClick = () => {
		setEnvelopeOpen(true)
		setTimeout(() => setShowLetter(true), 600)
	}

	const litCount = candles.filter(Boolean).length

	return (
		<div className='flex flex-col items-center'>
			<AnimatePresence>
				{showConfetti && (
					<motion.div
						className='fixed inset-0 pointer-events-none z-50'
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
					>
						{[...Array(30)].map((_, i) => (
							<motion.div
								key={i}
								className='absolute w-2 h-2 rounded-full'
								style={{
									left: `${Math.random() * 100}%`,
									backgroundColor: ['#1a2744', '#5b8abf', '#e8785e', '#d4a853', '#ff6b9d'][i % 5],
								}}
								initial={{ top: '-5%', rotate: 0 }}
								animate={{
									top: '105%',
									rotate: Math.random() * 720,
									x: (Math.random() - 0.5) * 200,
								}}
								transition={{
									duration: 2 + Math.random() * 2,
									delay: Math.random() * 0.5,
									ease: 'easeOut',
								}}
							/>
						))}
					</motion.div>
				)}
			</AnimatePresence>

			<motion.div
				className='text-center mb-8'
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
			>
				<div className='w-16 h-16 rounded-2xl bg-navy/10 flex items-center justify-center mx-auto mb-4'>
					<Heart size={28} className='text-navy' />
				</div>
				<h3 className='text-2xl sm:text-3xl font-hand font-bold text-navy mb-2'>
					¡¡Feliz Cumpleeeeee mi amorr!!
				</h3>
				<p className='text-ink-muted text-sm'>
					El día finalmente llegó, esto es para tii.
				</p>
			</motion.div>

			<motion.div
				className='w-32 h-32 rounded-full overflow-hidden border-2 border-navy/20 mb-8 shadow-md'
				initial={{ opacity: 0, scale: 0.8 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ delay: 0.2 }}
			>
				<img src={birthdayKid} alt='Birthday' className='w-full h-full object-cover' />
			</motion.div>

			<motion.div
				className='mb-8'
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.3 }}
			>
				{!cakeCompleted && (
					<p className='text-ink-muted text-xs text-center mb-4 font-hand text-sm'>
						¡Toca las velas para apagarlas! ({litCount} restantes)
					</p>
				)}
				<Cake candles={candles} onBlowCandle={handleBlowCandle} />
			</motion.div>

			<AnimatePresence>
				{cakeCompleted && !showLetter && (
					<motion.div
						className='flex flex-col items-center'
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.5 }}
					>
						<PartyPopper size={28} className='text-navy mb-3' />
						<p className='text-ink-muted text-sm mb-6'>Pediste tu deseo verdadd? Ahora, hay algo más...</p>

						<motion.button
							onClick={handleEnvelopeClick}
							className='group flex flex-col items-center gap-3 p-6 bg-bg-card border border-navy/15 rounded-2xl hover:border-navy/30 transition-all shadow-sm hover:shadow-md'
							whileHover={{ scale: 1.02, y: -2 }}
							whileTap={{ scale: 0.98 }}
						>
							{envelopeOpen ? (
								<MailOpen size={36} className='text-navy' />
							) : (
								<Mail size={36} className='text-navy/40 group-hover:text-navy transition-colors' />
							)}
							<span className='text-sm text-ink-muted group-hover:text-ink-soft transition-colors font-hand text-base'>
								{envelopeOpen ? 'Abriendo...' : 'Una carta para ti'}
							</span>
						</motion.button>
					</motion.div>
				)}
			</AnimatePresence>

			<AnimatePresence>
				{showLetter && (
					<motion.div
						className='w-full max-w-md bg-bg-card border border-navy/15 rounded-2xl p-6 sm:p-8 mt-6 shadow-sm'
						initial={{ opacity: 0, y: 20, scale: 0.95 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						transition={{ type: 'spring', stiffness: 200, damping: 20 }}
					>
						<div className='flex items-center gap-2 mb-6'>
							<Heart size={16} className='text-navy' />
							<span className='text-navy/50 text-xs uppercase tracking-wider font-hand text-sm'>Una carta para ti</span>
						</div>
						<div className='space-y-4'>
							{BIRTHDAY_LETTER.split('\n\n').map((paragraph, i) => (
								<motion.p
									key={i}
									className='text-ink-soft text-sm leading-relaxed font-hand'
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={{ delay: 0.3 + i * 0.3 }}
								>
									{paragraph}
								</motion.p>
							))}
						</div>
						<button
							onClick={() => { setCandles(Array(7).fill(true)); setCakeCompleted(false); setShowLetter(false); setEnvelopeOpen(false) }}
							className='mt-6 px-6 py-2 border border-navy/20 text-navy/60 hover:text-navy hover:border-navy/40 font-hand text-base rounded-full transition-colors mx-auto block'
						>
							Rehacer
						</button>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

export default Day5Birthday
