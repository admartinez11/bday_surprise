import { useState, useRef } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

const YOUTUBE_ID = 'XezOkkUM--w'

const MusicPlayer = () => {
	const iframeRef = useRef(null)
	const [playing, setPlaying] = useState(false)
	const [loaded, setLoaded] = useState(false)

	const toggle = () => {
		if (!playing) {
			setLoaded(true)
			setPlaying(true)
		} else {
			setLoaded(false)
			setPlaying(false)
		}
	}

	return (
		<>
			{loaded && (
				<iframe
					ref={iframeRef}
					src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&loop=1&playlist=${YOUTUBE_ID}&controls=0&showinfo=0&rel=0&modestbranding=1&enablejsapi=1`}
					allow='autoplay'
					className='fixed w-0 h-0 opacity-0 pointer-events-none'
					style={{ position: 'fixed', top: -9999, left: -9999 }}
					title='Background music'
				/>
			)}
			<button
				onClick={toggle}
				className='fixed bottom-5 right-5 z-50 w-11 h-11 rounded-full bg-navy/80 hover:bg-navy text-white flex items-center justify-center shadow-lg backdrop-blur-sm transition-colors'
				aria-label={playing ? 'Silenciar música' : 'Reproducir música'}
			>
				{playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
			</button>
		</>
	)
}

export default MusicPlayer
