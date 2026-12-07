import { useState, useRef, useEffect, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, CheckCircle2 } from 'lucide-react'
import CakeAnimation from '@/components/CakeAnimation'
import { cn } from '@/lib/utils'

/*
  Generated grid (17r x 15c, 20 words, 19 intersections):

  PELO       B N
  E A  H  PIERNAS
  Q B VOZ E  A R
  U I  M  S  Z I
  I O  B  T  O Z
  T S  RISA  S
  A    O  N
  SONRISA A
        P S T
        A  CARITA
   GUSTOS   C
      O I   T
   D  R OJITOS
  BESOS N
   D  O ABRAZOS
   O
   S
*/

const GRID_WORDS = [
	{ id: 'pelo', num: 1, answer: 'PELO', dir: 'across', row: 0, col: 0, clue: 'Tu ____ que me amo acariciar' },
	{ id: 'pequitas', num: 1, answer: 'PEQUITAS', dir: 'down', row: 0, col: 0, clue: 'Tus _________ lindas q amo contar' },
	{ id: 'labios', num: 2, answer: 'LABIOS', dir: 'down', row: 0, col: 2, clue: 'Tus _____ q amo besar' },
	{ id: 'brazos', num: 3, answer: 'BRAZOS', dir: 'down', row: 0, col: 11, clue: 'Tus _____ que amo cuando me abrazas' },
	{ id: 'nariz', num: 4, answer: 'NARIZ', dir: 'down', row: 0, col: 13, clue: 'Tu _____ divina a la q amo rozar con mi nariz' },
	{ id: 'hombros', num: 5, answer: 'HOMBROS', dir: 'down', row: 1, col: 5, clue: 'Tus _______ que amo abrazar tmb' },
	{ id: 'pestanas', num: 6, answer: 'PESTANAS', dir: 'down', row: 1, col: 8, clue: 'Tus ________ que amo tocar' },
	{ id: 'piernas', num: 6, answer: 'PIERNAS', dir: 'across', row: 1, col: 8, clue: 'Tus _______ que amo cuando se entrelazan con las mías' },
	{ id: 'voz', num: 7, answer: 'VOZ', dir: 'across', row: 2, col: 4, clue: 'Tu ___ que amo escuchar' },
	{ id: 'risa', num: 8, answer: 'RISA', dir: 'across', row: 5, col: 5, clue: 'Tu ____ que amo escuchar siempre' },
	{ id: 'sonrisa', num: 9, answer: 'SONRISA', dir: 'across', row: 7, col: 0, clue: 'Tu _______ que es mi cosa favorita por siempre' },
	{ id: 'apasiona', num: 10, answer: 'APASIONA', dir: 'down', row: 7, col: 6, clue: 'Verte haciendo algo q te ________, amo verte emocionado' },
	{ id: 'tacto', num: 11, answer: 'TACTO', dir: 'down', row: 8, col: 10, clue: 'Tu _____ que amo cuando me tocas delicadamente' },
	{ id: 'carita', num: 12, answer: 'CARITA', dir: 'across', row: 9, col: 9, clue: 'Tu ______ hermosa que amo admirarla' },
	{ id: 'gustos', num: 13, answer: 'GUSTOS', dir: 'across', row: 10, col: 1, clue: 'Tus ______ y cosas que me has enseñado' },
	{ id: 'torso', num: 14, answer: 'TORSO', dir: 'down', row: 10, col: 4, clue: 'Tu _____ que amo abrazar' },
	{ id: 'dedos', num: 15, answer: 'DEDOS', dir: 'down', row: 12, col: 1, clue: 'Tus _____ que amo cuando están entrelazados con los míos' },
	{ id: 'ojitos', num: 16, answer: 'OJITOS', dir: 'across', row: 12, col: 6, clue: 'Tus ______ preciosos que amo mirar' },
	{ id: 'besos', num: 17, answer: 'BESOS', dir: 'across', row: 13, col: 0, clue: 'Tus _____ que amo que me des' },
	{ id: 'abrazos', num: 18, answer: 'ABRAZOS', dir: 'across', row: 14, col: 6, clue: 'Tus _______ que son mi lugar seguro' },
]

const EXTRA_CLUES = [
	{ id: 'corazoncito', answer: 'CORAZONCITO', clue: 'Tu ___________ tan especial q amo' },
	{ id: 'antebrazos', answer: 'ANTEBRAZOS', clue: 'Tus __________ que amo agarrar cuando estamos sentados' },
	{ id: 'personalidad', answer: 'PERSONALIDAD', clue: 'Tu _____________ que me hace reír y que amo' },
	{ id: 'inteligencia', answer: 'INTELIGENCIA', clue: 'Tu ____________ que me sorprende cada día' },
	{ id: 'olor', answer: 'OLOR', clue: 'Tu ____, mi adicción que amo' },
]

const ALL_25 = [
	'Tu corazoncito tan especial q amo',
	'Tu carita hermosa que amo admirarla',
	'Tus ojitos preciosos que amo mirar',
	'Tu nariz divina a la q amo rozar con mi nariz',
	'Tus labios q amo besar',
	'Tus pequitas lindas q amo contar',
	'Tus brazos que amo cuando me abrazas',
	'Tus antebrazos que amo agarrar cuando estamos sentados',
	'Tus dedos que amo cuando están entrelazados con los míos',
	'Tu olor, mi adicción que amo',
	'Tus abrazos que son mi lugar seguro',
	'Tus besos que amo que me des',
	'Tu voz que amo escuchar',
	'Tus piernas que amo cuando se entrelazan con las mías',
	'Tu torso que amo abrazar',
	'Tus hombros que amo abrazar tmb',
	'Tu pelo que me amo acariciar',
	'Tus pestañas que amo tocar',
	'Tu personalidad que me hace reír y que amo',
	'Tu inteligencia que me sorprende cada día',
	'Tu risa que amo escuchar siempre',
	'Tu tacto que amo cuando me tocas delicadamente',
	'Tus gustos y cosas que me has enseñado',
	'Verte haciendo o viendo algo q te apasiona, amo verte emocionado',
	'TU SONRISA que es mi cosa favorita por siempre, amo verte feliz de vdd',
]

const normalize = (s) =>
	s.toUpperCase()
		.replace(/[ÁÀÄÂ]/g, 'A').replace(/[ÉÈËÊ]/g, 'E')
		.replace(/[ÍÌÏÎ]/g, 'I').replace(/[ÓÒÖÔ]/g, 'O')
		.replace(/[ÚÙÜÛ]/g, 'U').replace(/Ñ/g, 'N')

const TOTAL = GRID_WORDS.length + EXTRA_CLUES.length

const HEARTS = Array.from({ length: 18 }, (_, i) => ({
	id: i,
	x: Math.random() * 100,
	delay: Math.random() * 2,
	dur: 3 + Math.random() * 3,
	size: 12 + Math.random() * 16,
	emoji: ['❤️', '💕', '💗', '🩷', '🤍'][i % 5],
}))

function buildGridData() {
	const cells = new Map()
	let minR = Infinity, maxR = -Infinity, minC = Infinity, maxC = -Infinity
	GRID_WORDS.forEach(w => {
		for (let i = 0; i < w.answer.length; i++) {
			const r = w.dir === 'across' ? w.row : w.row + i
			const c = w.dir === 'across' ? w.col + i : w.col
			const key = `${r},${c}`
			if (!cells.has(key)) cells.set(key, { r, c, letter: w.answer[i], wordIds: [], number: null })
			const cell = cells.get(key)
			cell.wordIds.push(w.id)
			if (i === 0 && cell.number == null) cell.number = w.num
			minR = Math.min(minR, r); maxR = Math.max(maxR, r)
			minC = Math.min(minC, c); maxC = Math.max(maxC, c)
		}
	})
	return { cells, minR, maxR, minC, maxC }
}

const Day0Crossword = ({ onComplete, isCompleted }) => {
	const grid = useMemo(buildGridData, [])
	const cols = grid.maxC - grid.minC + 1
	const rows = grid.maxR - grid.minR + 1

	const [solved, setSolved] = useState(() => {
		if (isCompleted) return [...GRID_WORDS.map(w => w.id), ...EXTRA_CLUES.map(e => e.id)]
		try { return JSON.parse(localStorage.getItem('bday-xword2') || '[]') } catch { return [] }
	})
	const [activeId, setActiveId] = useState(null)
	const [input, setInput] = useState('')
	const [wrong, setWrong] = useState(false)
	const [heartBurst, setHeartBurst] = useState(null)
	const inputRef = useRef(null)
	const allDone = solved.length >= TOTAL

	useEffect(() => {
		try { localStorage.setItem('bday-xword2', JSON.stringify(solved)) } catch {}
	}, [solved])

	useEffect(() => {
		if (allDone && !isCompleted) onComplete()
	}, [allDone, isCompleted, onComplete])

	const selectWord = (id) => {
		if (solved.includes(id)) return
		setActiveId(activeId === id ? null : id)
		setInput('')
		setWrong(false)
		setTimeout(() => inputRef.current?.focus(), 50)
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		if (!activeId) return
		const word = GRID_WORDS.find(w => w.id === activeId) || EXTRA_CLUES.find(w => w.id === activeId)
		if (normalize(input.trim()) === normalize(word.answer)) {
			setSolved(prev => [...prev, activeId])
			setActiveId(null)
			setInput('')
			setHeartBurst(Date.now())
			setTimeout(() => setHeartBurst(null), 1200)
		} else {
			setWrong(true)
			setTimeout(() => setWrong(false), 600)
		}
	}

	const handleCellClick = (key) => {
		const cell = grid.cells.get(key)
		if (!cell) return
		const unsolved = cell.wordIds.filter(id => !solved.includes(id))
		if (!unsolved.length) return
		if (activeId && unsolved.includes(activeId)) {
			const other = unsolved.find(id => id !== activeId)
			selectWord(other || activeId)
		} else {
			selectWord(unsolved[0])
		}
	}

	const getCellLetter = (key) => {
		const cell = grid.cells.get(key)
		if (!cell) return null
		if (cell.wordIds.some(id => solved.includes(id))) return cell.letter
		return ''
	}

	const isCellOfWord = (key, wordId) => grid.cells.get(key)?.wordIds.includes(wordId)

	const activeClue = activeId
		? (GRID_WORDS.find(w => w.id === activeId) || EXTRA_CLUES.find(w => w.id === activeId))?.clue
		: null

	const acrossClues = GRID_WORDS.filter(w => w.dir === 'across')
	const downClues = GRID_WORDS.filter(w => w.dir === 'down')

	const reset = () => {
		setSolved([])
		setActiveId(null)
		setInput('')
		try { localStorage.removeItem('bday-xword2') } catch {}
	}

	return (
		<div className='flex flex-col items-center'>
			{/* Header */}
			<motion.div className='text-center mb-5' initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
				<div className='w-14 h-14 rounded-2xl bg-navy/10 flex items-center justify-center mx-auto mb-3'>
					<Heart size={24} className='text-navy' />
				</div>
				<h3 className='text-xl font-hand font-bold text-ink'>Crucigrama de cosas que</h3>
				<h3 className='text-3xl font-hand font-bold text-navy'>AMO</h3>
				<h3 className='text-xl font-hand font-bold text-ink mb-2'>de tii</h3>
				<p className='text-ink-muted text-xs'>{solved.length} / {TOTAL}</p>
			</motion.div>

			{/* Mini heart burst on correct answer */}
			<AnimatePresence>
				{heartBurst && (
					<div className='fixed inset-0 pointer-events-none z-50 flex items-center justify-center'>
						{[...Array(8)].map((_, i) => (
							<motion.span
								key={`${heartBurst}-${i}`}
								className='absolute text-xl'
								initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
								animate={{
									scale: [0, 1.2, 0.8],
									x: Math.cos(i * Math.PI / 4) * 60,
									y: Math.sin(i * Math.PI / 4) * 60 - 20,
									opacity: [1, 1, 0],
								}}
								exit={{ opacity: 0 }}
								transition={{ duration: 0.8, ease: 'easeOut' }}
							>
								{['❤️', '💗'][i % 2]}
							</motion.span>
						))}
					</div>
				)}
			</AnimatePresence>

			{/* Input (always above, full width) */}
			<AnimatePresence>
				{activeId && !solved.includes(activeId) && (
					<motion.form
						onSubmit={handleSubmit}
						className='w-full max-w-lg mb-4'
						initial={{ opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
					>
						<p className='text-ink-soft text-sm font-hand mb-2 text-center'>{activeClue}</p>
						<div className={cn(
							'flex gap-2 p-2.5 bg-bg-card border rounded-xl shadow-sm transition-colors',
							wrong ? 'border-red-300 animate-[shake_0.3s]' : 'border-navy/20'
						)}>
							<input
								ref={inputRef}
								value={input}
								onChange={e => setInput(e.target.value)}
								placeholder='Escribe la respuesta...'
								className='flex-1 bg-transparent text-ink font-hand text-lg outline-none px-2 placeholder:text-ink/25'
								autoComplete='off'
								autoCapitalize='off'
							/>
							<button type='submit' className='px-4 py-1.5 bg-navy text-white font-hand text-sm rounded-lg hover:bg-navy-light transition-colors'>
								OK
							</button>
						</div>
					</motion.form>
				)}
			</AnimatePresence>

			{/* Side-by-side layout: grid left, clues right (stacked on mobile) */}
			{!allDone && (
				<div className='w-full flex flex-col md:flex-row md:gap-6 md:items-start'>
					{/* Grid — left side */}
					<motion.div
						className='mb-4 md:mb-0 flex justify-center md:justify-start md:sticky md:top-20 shrink-0'
						initial={{ opacity: 0, scale: 0.95 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ delay: 0.1 }}
					>
						<div
							className='inline-grid'
							style={{
								gridTemplateColumns: `repeat(${cols}, minmax(20px, 24px))`,
								gridTemplateRows: `repeat(${rows}, minmax(20px, 24px))`,
								gap: '1px',
							}}
						>
							{Array.from({ length: rows * cols }, (_, idx) => {
								const ri = Math.floor(idx / cols)
								const ci = idx % cols
								const r = ri + grid.minR
								const c = ci + grid.minC
								const key = `${r},${c}`
								const cell = grid.cells.get(key)

								if (!cell) return <div key={key} />

								const letter = getCellLetter(key)
								const highlighted = activeId && isCellOfWord(key, activeId)
								const cellSolved = cell.wordIds.some(id => solved.includes(id))

								return (
									<div
										key={key}
										onClick={() => handleCellClick(key)}
										className={cn(
											'relative border flex items-center justify-center cursor-pointer select-none transition-colors aspect-square',
											highlighted
												? 'bg-navy/15 border-navy/50'
												: cellSolved
													? 'bg-navy/5 border-navy/20'
													: 'bg-white border-navy/25'
										)}
									>
										{cell.number != null && (
											<span className='absolute top-0 left-px text-[7px] leading-none font-bold text-navy/50'>
												{cell.number}
											</span>
										)}
										{letter && (
											<motion.span
												className='font-hand text-xs font-bold text-navy'
												initial={{ scale: 0 }}
												animate={{ scale: 1 }}
											>
												{letter}
											</motion.span>
										)}
									</div>
								)
							})}
						</div>
					</motion.div>

					{/* Clues — right side */}
					<div className='flex-1 min-w-0'>
						<div className='mb-3'>
							<h4 className='font-hand font-bold text-navy text-sm mb-1.5 border-b border-navy/10 pb-1'>Horizontales →</h4>
							{acrossClues.map(w => (
								<button
									key={w.id}
									onClick={() => selectWord(w.id)}
									disabled={solved.includes(w.id)}
									className={cn(
										'block w-full text-left py-1 px-1.5 rounded font-hand text-sm transition-colors leading-snug',
										solved.includes(w.id) ? 'text-navy/30 line-through' :
										activeId === w.id ? 'bg-navy/10 text-navy font-bold' : 'text-ink-soft hover:bg-ink/5'
									)}
								>
									<span className='font-bold mr-1'>{w.num}.</span>{w.clue}
								</button>
							))}
						</div>
						<div className='mb-3'>
							<h4 className='font-hand font-bold text-navy text-sm mb-1.5 border-b border-navy/10 pb-1'>Verticales ↓</h4>
							{downClues.map(w => (
								<button
									key={w.id}
									onClick={() => selectWord(w.id)}
									disabled={solved.includes(w.id)}
									className={cn(
										'block w-full text-left py-1 px-1.5 rounded font-hand text-sm transition-colors leading-snug',
										solved.includes(w.id) ? 'text-navy/30 line-through' :
										activeId === w.id ? 'bg-navy/10 text-navy font-bold' : 'text-ink-soft hover:bg-ink/5'
									)}
								>
									<span className='font-bold mr-1'>{w.num}.</span>{w.clue}
								</button>
							))}
						</div>

						{/* Extra fill-in clues */}
						<div>
							<h4 className='font-hand font-bold text-navy text-sm mb-1.5 border-b border-navy/10 pb-1'>Más cosas que amo... ♡</h4>
							{EXTRA_CLUES.map(w => (
								<button
									key={w.id}
									onClick={() => selectWord(w.id)}
									disabled={solved.includes(w.id)}
									className={cn(
										'block w-full text-left py-1.5 px-1.5 rounded font-hand text-sm transition-colors leading-snug',
										solved.includes(w.id) ? 'text-navy/30 line-through' :
										activeId === w.id ? 'bg-navy/10 text-navy font-bold' : 'text-ink-soft hover:bg-ink/5'
									)}
								>
									{solved.includes(w.id) ? <CheckCircle2 size={12} className='inline mr-1' /> : '• '}
									{w.clue}
								</button>
							))}
						</div>
					</div>
				</div>
			)}

			{/* Grid alone when completed (for show) */}
			{allDone && (
				<motion.div
					className='mb-6 flex justify-center'
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
				>
					<div
						className='inline-grid'
						style={{
							gridTemplateColumns: `repeat(${cols}, minmax(20px, 24px))`,
							gridTemplateRows: `repeat(${rows}, minmax(20px, 24px))`,
							gap: '1px',
						}}
					>
						{Array.from({ length: rows * cols }, (_, idx) => {
							const ri = Math.floor(idx / cols)
							const ci = idx % cols
							const r = ri + grid.minR
							const c = ci + grid.minC
							const key = `${r},${c}`
							const cell = grid.cells.get(key)
							if (!cell) return <div key={key} />
							return (
								<div key={key} className='relative border bg-navy/5 border-navy/20 flex items-center justify-center aspect-square'>
									{cell.number != null && (
										<span className='absolute top-0 left-px text-[7px] leading-none font-bold text-navy/50'>{cell.number}</span>
									)}
									<span className='font-hand text-xs font-bold text-navy'>{cell.letter}</span>
								</div>
							)
						})}
					</div>
				</motion.div>
			)}

			{/* Floating hearts on completion */}
			{allDone && (
				<div className='fixed inset-0 pointer-events-none overflow-hidden z-40'>
					{HEARTS.map(h => (
						<motion.span
							key={h.id}
							className='absolute text-lg select-none'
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

			{/* Completion */}
			<AnimatePresence>
				{allDone && (
					<motion.div
						className='mt-2 w-full max-w-md text-center relative z-10'
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.3 }}
					>
						<motion.div
							className='mb-4'
							initial={{ scale: 0, rotate: -20 }}
							animate={{ scale: 1, rotate: 0 }}
							transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.1 }}
						>
							<CakeAnimation />
						</motion.div>
						<motion.p
							className='font-hand text-3xl font-bold text-navy mb-1'
							initial={{ scale: 0 }}
							animate={{ scale: 1 }}
							transition={{ type: 'spring', delay: 0.3 }}
						>
							¡Lo lograste!
						</motion.p>
						<p className='text-ink-muted text-sm mb-5'>Las 25 cosas que amo de ti:</p>
						<div className='flex flex-col gap-1.5 text-left bg-bg-card/60 backdrop-blur-sm rounded-2xl p-4 border border-navy/10'>
							{ALL_25.map((thing, i) => (
								<motion.p
									key={i}
									className='font-hand text-ink text-sm leading-snug'
									initial={{ opacity: 0, x: -15 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.5 + i * 0.06 }}
								>
									<span className='text-navy font-bold mr-1'>{i + 1}.</span> {thing}
								</motion.p>
							))}
						</div>
						<button
							onClick={reset}
							className='mt-6 px-6 py-2 border border-navy/20 text-navy/60 hover:text-navy hover:border-navy/40 font-hand text-base rounded-full transition-colors'
						>
							Rehacer
						</button>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

export default Day0Crossword
