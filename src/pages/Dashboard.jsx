import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Gift, Lock, CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react'
import { useCountdown } from '@/hooks/useCountdown'
import { useProgress } from '@/hooks/useProgress'
import { DAYS, COUNTDOWN_START } from '@/data/content'
import { cn } from '@/lib/utils'

const ICONS = { Gift }

const CountdownUnit = ({ value, label }) => (
	<div className='flex flex-col items-center'>
		<div className='bg-bg-card border border-ink/10 rounded-2xl w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mb-2 shadow-sm'>
			<span className='text-2xl sm:text-3xl font-hand font-bold text-navy'>{String(value).padStart(2, '0')}</span>
		</div>
		<span className='text-[10px] sm:text-xs text-ink-muted uppercase tracking-widest font-medium'>{label}</span>
	</div>
)

const DayCard = ({ day, index, isUnlocked, isCompleted }) => {
	const Icon = ICONS[day.icon]
	const locked = !isUnlocked

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.1 * index, duration: 0.5 }}
		>
			{locked ? (
				<div className='group relative bg-bg-card/50 border border-ink/5 rounded-2xl p-5 sm:p-6 opacity-40 cursor-not-allowed'>
					<div className='flex items-center justify-between'>
						<div className='flex items-center gap-4'>
							<div className='w-12 h-12 rounded-xl bg-ink/5 flex items-center justify-center'>
								<Lock size={20} className='text-ink/20' />
							</div>
							<div>
								<div className='flex items-center gap-2'>
									<span className='text-sm text-ink/30 font-hand text-lg'>Día {day.id}</span>
								</div>
								<h3 className='text-base font-semibold text-ink/30'>{day.title}</h3>
								<p className='text-sm text-ink/15'>{day.subtitle}</p>
							</div>
						</div>
						<span className='text-xs text-ink/15 hidden sm:block'>
							{day.date.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })}
						</span>
					</div>
				</div>
			) : (
				<Link to={`/day/${day.id}`}>
					<div className={cn(
						'group relative bg-bg-card border border-ink/8 rounded-2xl p-5 sm:p-6 transition-all duration-300 shadow-sm',
						'hover:border-navy/20 hover:shadow-md hover:-translate-y-0.5',
						isCompleted && 'border-navy/15'
					)}>
						<div className='flex items-center justify-between'>
							<div className='flex items-center gap-4'>
								<div className={cn(
									'w-12 h-12 rounded-xl flex items-center justify-center transition-colors',
									isCompleted ? 'bg-navy/10 text-navy' : 'bg-ink/5 text-ink/40 group-hover:bg-navy/10 group-hover:text-navy'
								)}>
									<Icon size={22} />
								</div>
								<div>
									<div className='flex items-center gap-2'>
										<span className='text-lg font-hand text-navy/60 font-semibold'>Día {day.id}</span>
										{isCompleted && <CheckCircle2 size={14} className='text-navy' />}
									</div>
									<h3 className='text-base font-semibold text-ink group-hover:text-navy transition-colors'>{day.title}</h3>
									<p className='text-sm text-ink-muted'>{day.subtitle}</p>
								</div>
							</div>
							<div className='flex items-center gap-3'>
								<span className='text-xs text-ink/20 hidden sm:block'>
									{day.date.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })}
								</span>
								<ChevronRight size={18} className='text-ink/15 group-hover:text-navy/40 transition-colors' />
							</div>
						</div>
					</div>
				</Link>
			)}
		</motion.div>
	)
}

const Dashboard = () => {
	const timeLeft = useCountdown()
	const { isCompleted } = useProgress()

	const now = new Date()
	const isDayUnlocked = () => true // TODO: restore date lock: now >= day.date
	const completedCount = DAYS.filter(d => isCompleted(d.id)).length

	return (
		<div className='min-h-screen flex flex-col'>
			<div className='flex-1 flex flex-col items-center px-4 py-10 sm:py-16'>
				<motion.div
					className='text-center mb-10 sm:mb-14'
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
				>
					<Link to='/' className='inline-flex items-center gap-1.5 text-ink-muted hover:text-navy transition-colors text-sm mb-6'>
						<ArrowLeft size={16} />
						<span className='font-hand text-base'>Volver</span>
					</Link>
					<p className='text-ink-muted text-xs uppercase tracking-[0.3em] mb-4'>Una cuenta regresiva especial para ti</p>

					<h1 className='text-4xl sm:text-6xl font-hand font-bold text-navy mb-1 leading-tight'>
						{timeLeft.passed ? (
							<>¡¡Feliz Cumpleaños!! <span className='inline-block animate-bounce'>🎂</span></>
						) : timeLeft.days === 0 ? (
							'¡Ya casi es hora!'
						) : (
							<>{timeLeft.days} {timeLeft.days === 1 ? 'Día' : 'Días'} Para Tu Cumpleaños</>
						)}
					</h1>
					{!timeLeft.passed && (
						<p className='text-navy/40 text-base mt-3 font-hand font-semibold tracking-wide'>14 de Diciembre</p>
					)}
				</motion.div>

				{!timeLeft.passed && (
					<motion.div
						className='flex gap-3 sm:gap-5 mb-12 sm:mb-16'
						initial={{ opacity: 0, scale: 0.95 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ delay: 0.2, duration: 0.5 }}
					>
						<CountdownUnit value={timeLeft.days} label='Días' />
						<CountdownUnit value={timeLeft.hours} label='Horas' />
						<CountdownUnit value={timeLeft.minutes} label='Min' />
						<CountdownUnit value={timeLeft.seconds} label='Seg' />
					</motion.div>
				)}

				<div className='w-full max-w-xl mb-8'>
					<div className='flex items-center justify-between mb-5'>
						<h2 className='text-xl font-hand font-semibold text-ink-soft'>Tus Sorpresas</h2>
						<span className='text-sm text-ink-muted'>{completedCount} / {DAYS.length}</span>
					</div>

					<div className='w-full bg-ink/5 rounded-full h-1.5 mb-8'>
						<motion.div
							className='bg-gradient-to-r from-navy/70 to-navy h-1.5 rounded-full'
							initial={{ width: 0 }}
							animate={{ width: `${(completedCount / DAYS.length) * 100}%` }}
							transition={{ duration: 0.8, delay: 0.3 }}
						/>
					</div>

					<div className='flex flex-col gap-3'>
						{DAYS.map((day, i) => (
							<DayCard
								key={day.id}
								day={day}
								index={i}
								isUnlocked={isDayUnlocked(day)}
								isCompleted={isCompleted(day.id)}
							/>
						))}
					</div>
				</div>

				<motion.p
					className='text-ink/15 text-xs mt-auto pt-8 font-hand text-base'
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 1 }}
				>
					Hecho con amor, solo para ti ♥
				</motion.p>
			</div>
		</div>
	)
}

export default Dashboard
