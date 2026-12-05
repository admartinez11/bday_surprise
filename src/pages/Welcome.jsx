import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import couplePhoto from '@/assets/welcome-photo.jpg'

const Welcome = () => {
	const navigate = useNavigate()

	return (
		<main
			className='relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-10'
			style={{
				backgroundColor: '#0d1c42',
				backgroundImage: [
					'radial-gradient(ellipse at 50% 42%, rgba(30,54,114,0.42) 0%, rgba(13,28,66,0.25) 55%, rgba(6,14,36,0.72) 100%)',
					'repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 1px, transparent 1px, transparent 3px)',
					'repeating-linear-gradient(90deg, rgba(255,255,255,0.016) 0px, rgba(255,255,255,0.016) 1px, transparent 1px, transparent 3px)',
				].join(', '),
			}}
		>
			<div className='relative z-10 flex w-full max-w-[640px] flex-col items-center'>
				<motion.p
					className='text-center text-[13px] sm:text-[15px] font-light tracking-[0.26em] uppercase'
					style={{ color: '#EDE2CB', opacity: 0.9 }}
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 0.9, y: 0 }}
					transition={{ duration: 0.6 }}
				>
					Un regalito para el mejor
				</motion.p>

				<motion.h1
					className='relative z-20 mb-4 sm:mb-6 -rotate-[2.5deg] select-none text-center text-[44px] sm:text-[72px] md:text-[90px] leading-[0.86] whitespace-nowrap drop-shadow-[0_4px_16px_rgba(3,8,24,0.55)]'
					style={{ color: '#EDE2CB', fontFamily: '"Allison", cursive' }}
					initial={{ opacity: 0, y: 15 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.2 }}
				>
					¡¡Feliz cumple mi amor!!
				</motion.h1>

				{/* Polaroid */}
				<motion.div
					className='relative z-10 w-full max-w-[340px] sm:max-w-[430px] md:max-w-[468px] -rotate-[1.6deg] hover:rotate-0 transition-transform duration-300 shadow-[0_24px_60px_rgba(3,8,24,0.58)] ring-1 ring-black/10 p-4 pb-11 sm:p-5 sm:pb-14'
					style={{
						backgroundColor: '#f6f1e4',
						backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.55) 0%, rgba(235,224,200,0.35) 100%)',
					}}
					initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
					animate={{ opacity: 1, scale: 1, rotate: -1.6 }}
					transition={{ type: 'spring', stiffness: 120, damping: 15, delay: 0.4 }}
				>
					<div className='relative aspect-[4/3] w-full overflow-hidden ring-1 ring-black/10' style={{ backgroundColor: '#DDD4C1' }}>
						<img
							src={couplePhoto}
							alt='Nosotros'
							className='h-full w-full object-cover'
						/>
					</div>
					<motion.p
						className='font-hand text-[28px] sm:text-[32px] leading-[1.05] mt-3.5 px-1'
						style={{ color: '#15244A' }}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.8 }}
					>
						te amo ♥
					</motion.p>
				</motion.div>

				{/* Button */}
				<motion.div
					className='mt-8 sm:mt-10'
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.8 }}
				>
					<motion.button
						onClick={() => navigate('/countdown')}
						className='cursor-pointer whitespace-nowrap rounded-full px-9 py-3 sm:px-10 sm:py-3.5 text-[14px] sm:text-[15px] font-bold tracking-[0.08em] uppercase shadow-[0_10px_28px_rgba(3,8,24,0.48)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0'
						style={{ backgroundColor: '#E5DAC3', color: '#0D1C42' }}
						whileHover={{ scale: 1.03 }}
						whileTap={{ scale: 0.97 }}
					>
						¿LISTO?
					</motion.button>
				</motion.div>
			</div>
		</main>
	)
}

export default Welcome
