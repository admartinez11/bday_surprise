import { useParams, Navigate } from 'react-router-dom'
import { DAYS } from '@/data/content'
import BackButton from '@/components/BackButton'
import Day1Puzzle from '@/components/days/Day1Puzzle'
import Day2Playlist from '@/components/days/Day2Playlist'
import Day3Bouquet from '@/components/days/Day3Bouquet'
import Day4Wishes from '@/components/days/Day4Wishes'
import Day5Birthday from '@/components/days/Day5Birthday'
import { useProgress } from '@/hooks/useProgress'

const DAY_COMPONENTS = {
	1: Day1Puzzle,
	2: Day2Playlist,
	3: Day3Bouquet,
	4: Day4Wishes,
	5: Day5Birthday,
}

const COUNTDOWN_LABELS = {
	1: '-5 días para tu cumple',
	2: '-4 días para tu cumple',
	3: '-3 días para tu cumple',
	4: '-2 días para tu cumple',
	5: '-1 día para tu cumple',
}

const DayPage = () => {
	const { dayId } = useParams()
	const id = parseInt(dayId)
	const day = DAYS.find(d => d.id === id)
	const { markCompleted, isCompleted } = useProgress()

	if (!day) return <Navigate to='/' replace />

	// TODO: restore date lock
	// const now = new Date()
	// if (now < day.date) return <Navigate to='/' replace />

	const DayComponent = DAY_COMPONENTS[id]

	return (
		<div className='min-h-screen'>
			<div className='sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-ink/5'>
				<div className='max-w-3xl mx-auto px-4 py-3 flex items-center justify-between'>
					<BackButton />
					<div className='text-center'>
						<h2 className='text-lg font-hand font-bold text-navy'>{COUNTDOWN_LABELS[id]}</h2>
					</div>
					<div className='w-9' />
				</div>
			</div>
			<div className='max-w-3xl mx-auto px-4 py-8'>
				<DayComponent
					day={day}
					onComplete={() => markCompleted(day.id)}
					isCompleted={isCompleted(day.id)}
				/>
			</div>
		</div>
	)
}

export default DayPage
