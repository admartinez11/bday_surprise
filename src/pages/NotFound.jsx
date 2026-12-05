import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const NotFound = () => (
	<div className='min-h-screen flex flex-col items-center justify-center bg-bg text-ink px-4'>
		<h1 className='text-6xl font-bold font-hand text-navy mb-4'>404</h1>
		<p className='text-ink-muted mb-8'>Esta página no existe.</p>
		<Link to='/' className='flex items-center gap-2 text-navy hover:text-navy-light transition-colors'>
			<ArrowLeft size={18} />
			Volver al inicio
		</Link>
	</div>
)

export default NotFound
