import { useState, useRef, useEffect } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import musicFile from '@/assets/honeybee.mp3'

const MusicPlayer = () => {
	const audioRef = useRef(null)
	const [playing, setPlaying] = useState(false)

	useEffect(() => {
		const audio = new Audio(musicFile)
		audio.loop = true
		audio.volume = 0.3
		audioRef.current = audio
		return () => {
			audio.pause()
			audio.src = ''
		}
	}, [])

	const toggle = () => {
		const audio = audioRef.current
		if (!audio) return
		if (playing) {
			audio.pause()
		} else {
			audio.play().catch(() => {})
		}
		setPlaying(!playing)
	}

	return (
		<button
			onClick={toggle}
			className='fixed bottom-5 right-5 z-50 w-11 h-11 rounded-full bg-navy/80 hover:bg-navy text-white flex items-center justify-center shadow-lg backdrop-blur-sm transition-colors'
			aria-label={playing ? 'Silenciar música' : 'Reproducir música'}
		>
			{playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
		</button>
	)
}

export default MusicPlayer
