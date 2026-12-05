import { useState, useEffect } from 'react'
import { BIRTHDAY_DATE } from '@/data/content'

export function useCountdown() {
	const [timeLeft, setTimeLeft] = useState(getTimeLeft())

	function getTimeLeft() {
		const now = new Date()
		const diff = BIRTHDAY_DATE - now

		if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true }

		return {
			days: Math.floor(diff / (1000 * 60 * 60 * 24)),
			hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
			minutes: Math.floor((diff / (1000 * 60)) % 60),
			seconds: Math.floor((diff / 1000) % 60),
			passed: false,
		}
	}

	useEffect(() => {
		const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
		return () => clearInterval(timer)
	}, [])

	return timeLeft
}
