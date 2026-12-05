import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'bday-countdown-progress'

function loadProgress() {
	try {
		const saved = localStorage.getItem(STORAGE_KEY)
		return saved ? JSON.parse(saved) : {}
	} catch {
		return {}
	}
}

function saveProgress(progress) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
	} catch { /* silent */ }
}

export function useProgress() {
	const [progress, setProgress] = useState(loadProgress)

	useEffect(() => {
		saveProgress(progress)
	}, [progress])

	const markCompleted = useCallback((dayId) => {
		setProgress(prev => ({ ...prev, [dayId]: true }))
	}, [])

	const isCompleted = useCallback((dayId) => {
		return !!progress[dayId]
	}, [progress])

	return { progress, markCompleted, isCompleted }
}
