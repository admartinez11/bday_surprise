import { motion } from 'framer-motion'

const CakeAnimation = () => (
	<motion.div
		className='flex flex-col items-center py-4'
		initial={{ scale: 0, opacity: 0 }}
		animate={{ scale: 1, opacity: 1 }}
		transition={{ type: 'spring', stiffness: 200, damping: 15 }}
	>
		<svg width='160' height='140' viewBox='0 0 160 140' fill='none' xmlns='http://www.w3.org/2000/svg'>
			{/* Candle flames */}
			<motion.ellipse cx='55' cy='18' rx='5' ry='8' fill='url(#flame1)'
				animate={{ scaleY: [1, 1.2, 0.9, 1], opacity: [0.9, 1, 0.85, 0.9] }}
				transition={{ duration: 0.8, repeat: Infinity }} style={{ transformOrigin: '55px 22px' }}
			/>
			<motion.ellipse cx='80' cy='14' rx='5' ry='9' fill='url(#flame2)'
				animate={{ scaleY: [1, 0.9, 1.25, 1], opacity: [1, 0.85, 1, 0.9] }}
				transition={{ duration: 0.7, repeat: Infinity, delay: 0.2 }} style={{ transformOrigin: '80px 18px' }}
			/>
			<motion.ellipse cx='105' cy='18' rx='5' ry='8' fill='url(#flame3)'
				animate={{ scaleY: [0.9, 1.15, 1, 0.9], opacity: [0.85, 1, 0.9, 0.85] }}
				transition={{ duration: 0.9, repeat: Infinity, delay: 0.1 }} style={{ transformOrigin: '105px 22px' }}
			/>

			{/* Candle glow */}
			<circle cx='55' cy='20' r='10' fill='#FDE68A' opacity='0.2' />
			<circle cx='80' cy='16' r='10' fill='#FDE68A' opacity='0.2' />
			<circle cx='105' cy='20' r='10' fill='#FDE68A' opacity='0.2' />

			{/* Candles */}
			<rect x='52' y='26' width='6' height='22' rx='2' fill='#F9A8D4' />
			<rect x='77' y='22' width='6' height='26' rx='2' fill='#93C5FD' />
			<rect x='102' y='26' width='6' height='22' rx='2' fill='#F9A8D4' />

			{/* Cake top layer - frosting drips */}
			<path d='M30 52 C30 44, 130 44, 130 52 L130 52 C128 58, 124 62, 122 56 C118 64, 112 58, 110 62 C106 56, 100 64, 96 58 C92 64, 86 56, 82 62 C78 56, 72 64, 68 58 C64 64, 58 56, 54 62 C50 58, 44 64, 40 58 C36 64, 32 58, 30 52 Z' fill='#FBCFE8' />

			{/* Cake top layer */}
			<rect x='30' y='52' width='100' height='24' rx='4' fill='#FDF2F8' stroke='#F9A8D4' strokeWidth='1.5' />

			{/* Sprinkles on top layer */}
			<rect x='45' y='58' width='6' height='2' rx='1' fill='#FCA5A5' transform='rotate(-20 48 59)' />
			<rect x='65' y='60' width='6' height='2' rx='1' fill='#93C5FD' transform='rotate(15 68 61)' />
			<rect x='85' y='57' width='6' height='2' rx='1' fill='#FDE68A' transform='rotate(-10 88 58)' />
			<rect x='105' y='61' width='6' height='2' rx='1' fill='#A5B4FC' transform='rotate(25 108 62)' />
			<rect x='55' y='65' width='5' height='2' rx='1' fill='#86EFAC' transform='rotate(10 57 66)' />
			<rect x='95' y='65' width='5' height='2' rx='1' fill='#FCA5A5' transform='rotate(-15 97 66)' />

			{/* Cake bottom layer */}
			<rect x='24' y='76' width='112' height='30' rx='5' fill='#DBEAFE' stroke='#93C5FD' strokeWidth='1.5' />

			{/* Decorative line on bottom layer */}
			<path d='M32 88 Q44 82, 56 88 Q68 94, 80 88 Q92 82, 104 88 Q116 94, 128 88' stroke='#BFDBFE' strokeWidth='2' fill='none' strokeLinecap='round' />

			{/* Text on cake */}
			<text x='80' y='98' textAnchor='middle' fill='#1a2744' fontSize='9' fontWeight='600' letterSpacing='2'>FELIZ CUMPLE</text>

			{/* Cake plate */}
			<ellipse cx='80' cy='108' rx='64' ry='6' fill='#F3F4F6' stroke='#E5E7EB' strokeWidth='1' />

			{/* Shadow */}
			<ellipse cx='80' cy='118' rx='50' ry='4' fill='#00000008' />

			{/* Gradient definitions */}
			<defs>
				<radialGradient id='flame1' cx='50%' cy='70%' r='50%'>
					<stop offset='0%' stopColor='#FEF3C7' />
					<stop offset='50%' stopColor='#FBBF24' />
					<stop offset='100%' stopColor='#F97316' />
				</radialGradient>
				<radialGradient id='flame2' cx='50%' cy='70%' r='50%'>
					<stop offset='0%' stopColor='#FEF9C3' />
					<stop offset='50%' stopColor='#FACC15' />
					<stop offset='100%' stopColor='#FB923C' />
				</radialGradient>
				<radialGradient id='flame3' cx='50%' cy='70%' r='50%'>
					<stop offset='0%' stopColor='#FEF3C7' />
					<stop offset='50%' stopColor='#FCD34D' />
					<stop offset='100%' stopColor='#F97316' />
				</radialGradient>
			</defs>
		</svg>
	</motion.div>
)

export default CakeAnimation
