import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import Doodles from '@/components/Doodles'
import MusicPlayer from '@/components/MusicPlayer'
import Welcome from '@/pages/Welcome'
import Dashboard from '@/pages/Dashboard'
import DayPage from '@/pages/DayPage'
import NotFound from '@/pages/NotFound'

const RootLayout = () => (
	<div className='min-h-screen w-full bg-bg relative'>
		<Doodles />
		<div className='relative z-10'>
			<Outlet />
		</div>
	</div>
)

const router = createBrowserRouter([
	{ path: '/', element: <Welcome /> },
	{
		element: <RootLayout />,
		errorElement: <NotFound />,
		children: [
			{ path: '/countdown', element: <Dashboard /> },
			{ path: '/day/:dayId', element: <DayPage /> },
			{ path: '*', element: <NotFound /> },
		],
	},
])

const App = () => (
	<>
		<RouterProvider router={router} />
		<MusicPlayer />
	</>
)

export default App
