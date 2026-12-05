import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const BackButton = () => (
	<Link to='/countdown' className='flex items-center gap-1.5 text-ink-muted hover:text-navy transition-colors text-sm'>
		<ArrowLeft size={16} />
		<span className='hidden sm:inline'>Volver</span>
	</Link>
)

export default BackButton
