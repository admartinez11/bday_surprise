const Doodles = () => (
	<div className='fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-[0.04]'>
		{/* Bunting / banner top left */}
		<svg className='absolute -top-2 left-4 w-40 h-24' viewBox='0 0 160 90' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
			<path d='M5 20 Q40 8, 80 18 Q120 28, 155 15' />
			<path d='M25 20 L18 42 L32 42 Z' fill='currentColor' />
			<path d='M55 17 L48 39 L62 39 Z' fill='currentColor' />
			<path d='M85 19 L78 41 L92 41 Z' fill='currentColor' />
			<path d='M115 22 L108 44 L122 44 Z' fill='currentColor' />
			<path d='M140 17 L133 39 L147 39 Z' fill='currentColor' />
		</svg>

		{/* Star top right */}
		<svg className='absolute top-12 right-8 w-12 h-12' viewBox='0 0 50 50' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
			<path d='M25 5 L29 20 L45 20 L32 29 L36 44 L25 35 L14 44 L18 29 L5 20 L21 20 Z' />
		</svg>

		{/* Small stars scattered */}
		<svg className='absolute top-28 right-24 w-5 h-5' viewBox='0 0 20 20' fill='currentColor'>
			<path d='M10 0 L12 7 L20 7 L14 12 L16 20 L10 15 L4 20 L6 12 L0 7 L8 7 Z' />
		</svg>

		<svg className='absolute top-44 left-6 w-4 h-4' viewBox='0 0 20 20' fill='currentColor'>
			<path d='M10 0 L12 7 L20 7 L14 12 L16 20 L10 15 L4 20 L6 12 L0 7 L8 7 Z' />
		</svg>

		{/* Sparkle / twinkle */}
		<svg className='absolute top-36 right-10 w-8 h-8' viewBox='0 0 30 30' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round'>
			<line x1='15' y1='2' x2='15' y2='28' />
			<line x1='2' y1='15' x2='28' y2='15' />
			<line x1='6' y1='6' x2='24' y2='24' />
			<line x1='24' y1='6' x2='6' y2='24' />
		</svg>

		{/* Confetti swirl left */}
		<svg className='absolute top-1/3 left-3 w-10 h-16' viewBox='0 0 40 60' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round'>
			<path d='M20 5 Q5 15, 20 25 Q35 35, 20 45 Q5 55, 20 58' />
		</svg>

		{/* Cake bottom right */}
		<svg className='absolute bottom-16 right-8 w-16 h-20' viewBox='0 0 60 75' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
			<rect x='10' y='35' width='40' height='15' rx='2' />
			<rect x='8' y='50' width='44' height='18' rx='2' />
			<line x1='20' y1='35' x2='20' y2='25' />
			<line x1='30' y1='35' x2='30' y2='22' />
			<line x1='40' y1='35' x2='40' y2='25' />
			<ellipse cx='20' cy='22' rx='3' ry='4' fill='currentColor' />
			<ellipse cx='30' cy='19' rx='3' ry='4' fill='currentColor' />
			<ellipse cx='40' cy='22' rx='3' ry='4' fill='currentColor' />
		</svg>

		{/* Gift box bottom left */}
		<svg className='absolute bottom-24 left-6 w-14 h-14' viewBox='0 0 55 55' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
			<rect x='5' y='20' width='45' height='30' rx='2' />
			<rect x='3' y='14' width='49' height='10' rx='2' />
			<line x1='27' y1='14' x2='27' y2='50' />
			<path d='M27 14 Q20 5, 12 14' />
			<path d='M27 14 Q34 5, 42 14' />
		</svg>

		{/* Dots scattered */}
		<svg className='absolute bottom-40 right-28 w-3 h-3' viewBox='0 0 10 10' fill='currentColor'>
			<circle cx='5' cy='5' r='4' />
		</svg>
		<svg className='absolute top-52 left-20 w-2 h-2' viewBox='0 0 10 10' fill='currentColor'>
			<circle cx='5' cy='5' r='4' />
		</svg>
		<svg className='absolute bottom-52 left-1/3 w-2 h-2' viewBox='0 0 10 10' fill='currentColor'>
			<circle cx='5' cy='5' r='4' />
		</svg>

		{/* Bunting bottom */}
		<svg className='absolute -bottom-1 right-1/4 w-32 h-16' viewBox='0 0 130 60' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
			<path d='M5 10 Q35 25, 65 12 Q95 0, 125 15' />
			<path d='M25 15 L20 35 L30 35 Z' fill='currentColor' />
			<path d='M60 12 L55 32 L65 32 Z' fill='currentColor' />
			<path d='M95 8 L90 28 L100 28 Z' fill='currentColor' />
		</svg>

		{/* Magic wand / sparkle left middle */}
		<svg className='absolute top-2/3 left-5 w-10 h-10' viewBox='0 0 40 40' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round'>
			<line x1='5' y1='35' x2='25' y2='15' />
			<path d='M25 15 L22 8 L30 12 L35 5 L32 13 L38 16 L30 17 Z' fill='currentColor' stroke='none' />
		</svg>
	</div>
)

export default Doodles
