import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Music, ExternalLink, CheckCircle2 } from 'lucide-react'
import { SPOTIFY_URL, SPOTIFY_EMBED_URL } from '@/data/content'
import CakeAnimation from '@/components/CakeAnimation'

const Day2Playlist = ({ onComplete, isCompleted }) => {
	const [loaded, setLoaded] = useState(false)

	useEffect(() => {
		if (!isCompleted) {
			const timer = setTimeout(() => onComplete(), 3000)
			return () => clearTimeout(timer)
		}
	}, [isCompleted, onComplete])

	return (
		<div className='flex flex-col items-center'>
			<motion.div
				className='text-center mb-8 max-w-md'
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
			>
				<div className='w-16 h-16 rounded-2xl bg-navy/10 flex items-center justify-center mx-auto mb-4'>
					<Music size={28} className='text-navy' />
				</div>
				<h3 className='text-2xl font-hand font-bold text-ink mb-2'>Una Playlist Para Ti</h3>
				<p className='text-ink-muted text-sm'>
					Hice una playlist con todas las canciones que me acuerdan a ti y a nosotros, espero te gusten muchoo y ntp que le seguiré agregando, te amoo.
				</p>
			</motion.div>

			<motion.div
				className='w-full max-w-md rounded-2xl overflow-hidden border border-ink/10 bg-bg-card shadow-sm'
				initial={{ opacity: 0, scale: 0.98 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ delay: 0.2 }}
			>
				<iframe
					src={SPOTIFY_EMBED_URL}
					width='100%'
					height='452'
					frameBorder='0'
					allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
					loading='lazy'
					className='rounded-2xl'
					onLoad={() => setLoaded(true)}
				/>
			</motion.div>

			<motion.a
				href={SPOTIFY_URL}
				target='_blank'
				rel='noopener noreferrer'
				className='mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#1DB954] hover:bg-[#1ed760] text-white font-semibold text-sm rounded-full transition-colors shadow-sm'
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 0.5 }}
			>
				Abrir en Spotify
				<ExternalLink size={14} />
			</motion.a>

			{isCompleted && (
				<motion.div
					className='flex flex-col items-center gap-4 mt-6'
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.3 }}
				>
					<CakeAnimation />
					<div className='flex items-center gap-2 text-navy/50 text-xs'>
						<CheckCircle2 size={14} />
						<span>Completado</span>
					</div>
				</motion.div>
			)}
		</div>
	)
}

export default Day2Playlist
