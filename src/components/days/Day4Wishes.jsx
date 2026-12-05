import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Sparkles, CheckCircle2 } from 'lucide-react'
import { WISHES } from '@/data/content'
import CakeAnimation from '@/components/CakeAnimation'
import { cn } from '@/lib/utils'

const Day4Wishes = ({ onComplete, isCompleted: alreadyCompleted }) => {
	const [opened, setOpened] = useState(() => {
		if (alreadyCompleted) return WISHES.map((_, i) => i)
		try {
			const saved = localStorage.getItem('bday-wishes-opened')
			return saved ? JSON.parse(saved) : []
		} catch { return [] }
	})
	const [activeWish, setActiveWish] = useState(null)
	const [allDone, setAllDone] = useState(alreadyCompleted)

	useEffect(() => {
		try { localStorage.setItem('bday-wishes-opened', JSON.stringify(opened)) } catch {}
	}, [opened])

	const handleOpen = (index) => {
		if (opened.includes(index)) {
			setActiveWish(activeWish === index ? null : index)
			return
		}

		const newOpened = [...opened, index]
		setOpened(newOpened)
		setActiveWish(index)

		if (newOpened.length === WISHES.length) {
			setAllDone(true)
			onComplete()
		}
	}

	return (
		<div className='flex flex-col items-center'>
			<motion.div
				className='text-center mb-8 max-w-md'
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
			>
				<div className='w-16 h-16 rounded-2xl bg-navy/10 flex items-center justify-center mx-auto mb-4'>
					<Sparkles size={28} className='text-navy' />
				</div>
				<h3 className='text-2xl font-hand font-bold text-ink mb-2'>17 Deseos de Cumpleaños</h3>
				<p className='text-ink-muted text-sm'>
					Un deseo por cada año de tu vida. Ábrelos uno por uno, vienen con mucho amor.
				</p>
			</motion.div>

			<div className='flex items-center gap-2 mb-6'>
				<span className='text-sm text-ink-muted'>{opened.length} / {WISHES.length} abiertos</span>
			</div>

			<div className='grid grid-cols-3 sm:grid-cols-4 gap-3 w-full max-w-md mb-6'>
				{WISHES.map((wish, i) => {
					const isOpened = opened.includes(i)
					const isActive = activeWish === i

					return (
						<motion.button
							key={i}
							onClick={() => handleOpen(i)}
							className={cn(
								'relative aspect-square rounded-xl border transition-all duration-300 flex flex-col items-center justify-center gap-1',
								isOpened
									? 'bg-navy/10 border-navy/20 text-navy'
									: 'bg-bg-card border-ink/8 text-ink-muted hover:border-navy/20 hover:bg-navy/5 shadow-sm',
								isActive && 'ring-2 ring-navy/30'
							)}
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							initial={{ opacity: 0, scale: 0.8 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ delay: i * 0.03 }}
						>
							{isOpened ? (
								<CheckCircle2 size={18} />
							) : (
								<Gift size={18} />
							)}
							<span className='text-xs font-bold font-hand text-base'>{i + 1}</span>
						</motion.button>
					)
				})}
			</div>

			<AnimatePresence mode='wait'>
				{activeWish !== null && (
					<motion.div
						key={activeWish}
						className='w-full max-w-md bg-bg-card border border-navy/15 rounded-2xl p-6 text-center shadow-sm'
						initial={{ opacity: 0, y: 10, scale: 0.98 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -10, scale: 0.98 }}
						transition={{ duration: 0.3 }}
					>
						<span className='text-navy/40 text-xs uppercase tracking-wider font-hand text-sm'>Deseo #{activeWish + 1}</span>
						<p className='text-ink-soft text-base mt-3 font-hand leading-relaxed'>
							"{WISHES[activeWish]}"
						</p>
					</motion.div>
				)}
			</AnimatePresence>

			<AnimatePresence>
				{allDone && (
					<motion.div
						className='mt-8 text-center'
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.5 }}
					>
						<CakeAnimation />
						<p className='text-ink font-hand text-xl font-bold mt-4'>17 deseos para tii</p>
						<p className='text-ink-muted text-sm mt-1'>Que cada uno se haga realidad este año, te amoo</p>
						<button
							onClick={() => { setOpened([]); setActiveWish(null); setAllDone(false); try { localStorage.removeItem('bday-wishes-opened') } catch {} }}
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

export default Day4Wishes
