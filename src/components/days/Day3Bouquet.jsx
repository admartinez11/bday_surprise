import { useState, useRef, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Flower2 } from 'lucide-react'
import * as THREE from 'three'
import CakeAnimation from '@/components/CakeAnimation'

const VERTEX_SHADER = `
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.);
}
`

const FRAGMENT_SHADER = `
#define PI 3.14159265359

uniform float u_ratio;
uniform vec2 u_cursor;
uniform float u_stop_time;
uniform float u_clean;
uniform vec2 u_stop_randomizer;

uniform sampler2D u_texture;
varying vec2 vUv;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
}

float get_flower_shape(vec2 _p, float _pet_n, float _angle, float _outline) {
    _angle *= 3.;
    _p = vec2(_p.x * cos(_angle) - _p.y * sin(_angle),
    _p.x * sin(_angle) + _p.y * cos(_angle));
    float a = atan(_p.y, _p.x);
    float flower_sectoral_shape = pow(abs(sin(a * _pet_n)), .4) + .25;
    vec2 flower_size_range = vec2(.03, .1);
    float size = flower_size_range[0] + u_stop_randomizer[0] * flower_size_range[1];
    float flower_radial_shape = pow(length(_p) / size, 2.);
    flower_radial_shape -= .1 * sin(8. * a);
    flower_radial_shape = max(.1, flower_radial_shape);
    flower_radial_shape += smoothstep(0., 0.03, -_p.y + .2 * abs(_p.x));
    float grow_time = step(.25, u_stop_time) * pow(u_stop_time, .3);
    float flower_shape = 1. - smoothstep(0., flower_sectoral_shape, _outline * flower_radial_shape / max(grow_time, 1e-4));
    flower_shape *= step(1e-4, grow_time) * (1. - step(1., grow_time));
    return flower_shape;
}

float get_stem_shape(vec2 _p, vec2 _uv, float _w, float _angle) {
    _w = max(.004, _w);
    float x_offset = _p.y * sin(_angle);
    x_offset *= pow(3. * _uv.y, 2.);
    _p.x -= x_offset;
    float noise_power = .5;
    float cursor_horizontal_noise = noise_power * snoise(2. * _uv * u_stop_randomizer[0]);
    cursor_horizontal_noise *= pow(dot(_p.y, _p.y), .6);
    cursor_horizontal_noise *= pow(dot(_uv.y, _uv.y), .3);
    _p.x += cursor_horizontal_noise;
    float left = smoothstep(-_w, 0., _p.x);
    float right = 1. - smoothstep(0., _w, _p.x);
    float stem_shape = left * right;
    float grow_time = 1. - smoothstep(0., .2, u_stop_time);
    float stem_top_mask = smoothstep(0., pow(grow_time, .5), .03 -_p.y);
    stem_shape *= stem_top_mask;
    stem_shape *= (1. - step(.17, u_stop_time));
    return stem_shape;
}

void main() {
    vec3 base = texture2D(u_texture, vUv).xyz;
    vec2 uv = vUv;
    uv.x *= u_ratio;
    vec2 cursor = vUv - u_cursor.xy;
    cursor.x *= u_ratio;

    vec3 stem_color = vec3(.1 + u_stop_randomizer[0] * .6, .6, .2);
    vec3 flower_color = vec3(.08 + .12 * u_stop_randomizer[1], .15 + .35 * u_stop_randomizer[0], .55 + .4 * u_stop_randomizer[1]);

    float angle = .5 * (u_stop_randomizer[0] - .5);

    float stem_shape = get_stem_shape(cursor, uv, .003, angle);
    stem_shape += get_stem_shape(cursor + vec2(0., .2 + .5 * u_stop_randomizer[0]), uv, .003, angle);
    float stem_mask = 1. - get_stem_shape(cursor, uv, .004, angle);
    stem_mask -= get_stem_shape(cursor + vec2(0., .2 + .5 * u_stop_randomizer[0]), uv, .004, angle);

    float petals_back_number = 1. + floor(u_stop_randomizer[0] * 2.);
    float angle_offset = -(2. * step(0., angle) - 1.) * .1 * u_stop_time;
    float flower_back_shape = get_flower_shape(cursor, petals_back_number, angle + angle_offset, 1.5);
    float flower_back_mask = 1. - get_flower_shape(cursor, petals_back_number, angle + angle_offset, 1.6);

    float petals_front_number = 2. + floor(u_stop_randomizer[1] * 2.);
    float flower_front_shape = get_flower_shape(cursor, petals_front_number, angle, 1.);
    float flower_front_mask = 1. - get_flower_shape(cursor, petals_front_number, angle, .95);

    vec3 color = base;
    color *= stem_mask;
    color *= flower_back_mask;
    color *= flower_front_mask;

    color += (stem_shape * stem_color);
    color += (flower_back_shape * (flower_color + vec3(0., .8 * u_stop_time, 0.)));
    color += (flower_front_shape * flower_color);

    color.r *= 1. - (flower_back_shape * flower_front_shape);
    color.g *= 1. - (.3 * flower_back_shape * flower_front_shape);

    color *= u_clean;

    gl_FragColor = vec4(color, 1.);
}
`

const MIN_FLOWERS = 5

const FlowerCanvas = ({ onFlowerCount }) => {
	const canvasRef = useRef(null)
	const stateRef = useRef({
		pointer: { x: 0, y: 0, clicked: false, vanishCanvas: false },
		flowerCount: 0,
	})

	useEffect(() => {
		const canvas = canvasRef.current
		if (!canvas) return

		const state = stateRef.current

		const renderer = new THREE.WebGLRenderer({ canvas, alpha: true })
		const sceneShader = new THREE.Scene()
		const sceneBasic = new THREE.Scene()
		const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 10)
		const clock = new THREE.Clock()

		const renderTargets = [
			new THREE.WebGLRenderTarget(1, 1),
			new THREE.WebGLRenderTarget(1, 1),
		]

		const shaderMaterial = new THREE.ShaderMaterial({
			uniforms: {
				u_stop_time: { value: 0 },
				u_stop_randomizer: { value: new THREE.Vector2(Math.random(), Math.random()) },
				u_cursor: { value: new THREE.Vector2(0.5, 0.5) },
				u_ratio: { value: canvas.clientWidth / canvas.clientHeight },
				u_texture: { value: null },
				u_clean: { value: 1 },
			},
			vertexShader: VERTEX_SHADER,
			fragmentShader: FRAGMENT_SHADER,
		})

		const basicMaterial = new THREE.MeshBasicMaterial()
		const planeGeo = new THREE.PlaneGeometry(2, 2)
		sceneBasic.add(new THREE.Mesh(planeGeo, basicMaterial))
		sceneShader.add(new THREE.Mesh(planeGeo, shaderMaterial))

		const updateSize = () => {
			const w = canvas.clientWidth
			const h = canvas.clientHeight
			shaderMaterial.uniforms.u_ratio.value = w / h
			const dpr = Math.min(window.devicePixelRatio, 2)
			renderer.setPixelRatio(dpr)
			renderer.setSize(w, h, false)
			const pw = Math.round(w * dpr)
			const ph = Math.round(h * dpr)
			renderTargets[0].setSize(pw, ph)
			renderTargets[1].setSize(pw, ph)
		}

		updateSize()

		let animId
		const render = () => {
			shaderMaterial.uniforms.u_clean.value = state.pointer.vanishCanvas ? 0 : 1
			shaderMaterial.uniforms.u_texture.value = renderTargets[0].texture

			if (state.pointer.clicked) {
				shaderMaterial.uniforms.u_cursor.value = new THREE.Vector2(
					state.pointer.x, 1 - state.pointer.y
				)
				shaderMaterial.uniforms.u_stop_randomizer.value = new THREE.Vector2(
					Math.random(), Math.random()
				)
				shaderMaterial.uniforms.u_stop_time.value = 0
				state.pointer.clicked = false
				state.flowerCount++
				onFlowerCount(state.flowerCount)
			}
			shaderMaterial.uniforms.u_stop_time.value += clock.getDelta()

			renderer.setRenderTarget(renderTargets[1])
			renderer.render(sceneShader, camera)
			basicMaterial.map = renderTargets[1].texture
			renderer.setRenderTarget(null)
			renderer.render(sceneBasic, camera)

			const tmp = renderTargets[0]
			renderTargets[0] = renderTargets[1]
			renderTargets[1] = tmp

			animId = requestAnimationFrame(render)
		}

		render()

		const handleResize = () => updateSize()
		window.addEventListener('resize', handleResize)

		const handleClick = (e) => {
			const rect = canvas.getBoundingClientRect()
			state.pointer.x = (e.clientX - rect.left) / rect.width
			state.pointer.y = (e.clientY - rect.top) / rect.height
			state.pointer.clicked = true
		}
		const handleTouch = (e) => {
			e.preventDefault()
			const rect = canvas.getBoundingClientRect()
			const touch = e.touches[0]
			state.pointer.x = (touch.clientX - rect.left) / rect.width
			state.pointer.y = (touch.clientY - rect.top) / rect.height
			state.pointer.clicked = true
		}

		canvas.addEventListener('click', handleClick)
		canvas.addEventListener('touchstart', handleTouch, { passive: false })

		return () => {
			cancelAnimationFrame(animId)
			window.removeEventListener('resize', handleResize)
			canvas.removeEventListener('click', handleClick)
			canvas.removeEventListener('touchstart', handleTouch)
			renderer.dispose()
			renderTargets[0].dispose()
			renderTargets[1].dispose()
			shaderMaterial.dispose()
			basicMaterial.dispose()
			planeGeo.dispose()
		}
	}, [onFlowerCount])

	return (
		<canvas
			ref={canvasRef}
			className='w-full rounded-2xl cursor-pointer'
			style={{ aspectRatio: '3/4' }}
		/>
	)
}

const Day3Bouquet = ({ onComplete, isCompleted: alreadyCompleted }) => {
	const [revealed, setRevealed] = useState(alreadyCompleted)
	const [flowerCount, setFlowerCount] = useState(0)
	const [done, setDone] = useState(alreadyCompleted)

	const handleFlowerCount = useCallback((count) => {
		setFlowerCount(count)
		if (count >= MIN_FLOWERS && !done) {
			setDone(true)
		}
	}, [done])

	useEffect(() => {
		if (done && !alreadyCompleted) onComplete()
	}, [done, alreadyCompleted, onComplete])

	const handleReveal = () => setRevealed(true)

	return (
		<div className='flex flex-col items-center'>
			<motion.div
				className='text-center mb-6 max-w-md'
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
			>
				<div className='w-16 h-16 rounded-2xl bg-navy/10 flex items-center justify-center mx-auto mb-4'>
					<Flower2 size={28} className='text-navy' />
				</div>
				<h3 className='text-2xl font-hand font-bold text-ink mb-2'>Un Ramo para tii</h3>
				<p className='text-ink-soft text-lg text-center max-w-sm font-hand'>
					Porque tú también mereces flores, solo porque sí
				</p>
			</motion.div>

			{!revealed ? (
				<motion.button
					onClick={handleReveal}
					className='mt-4 px-8 py-3 bg-navy text-white font-hand text-xl rounded-full hover:bg-navy-light transition-colors shadow-md hover:shadow-lg'
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.3 }}
				>
					Toca para revelar tus flores
				</motion.button>
			) : (
				<motion.div
					className='w-full max-w-lg'
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ type: 'spring', stiffness: 150, damping: 15 }}
				>
					{!done && (
						<motion.p
							className='text-center text-ink-muted text-sm mb-3 font-hand text-base'
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.3 }}
						>
							Toca en cualquier lugar para hacer crecer flores ({flowerCount}/{MIN_FLOWERS})
						</motion.p>
					)}

					<div className='rounded-2xl overflow-hidden border border-ink/10 shadow-lg bg-black'>
						<FlowerCanvas onFlowerCount={handleFlowerCount} />
					</div>

					{done && (
						<motion.div
							className='mt-8 flex flex-col items-center'
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.5 }}
						>
							<CakeAnimation />
							<p className='text-ink-soft font-hand text-lg text-center mt-2'>
								Una vez me dijiste que te daba curiosidad cómo se siente que te den flores, estás son eternas y únicas, te amo muchoo.
								
							</p>
							<button
								onClick={() => { setRevealed(false); setDone(false); setFlowerCount(0) }}
								className='mt-4 px-6 py-2 border border-navy/20 text-navy/60 hover:text-navy hover:border-navy/40 font-hand text-base rounded-full transition-colors'
							>
								Rehacer
							</button>
						</motion.div>
					)}
				</motion.div>
			)}
		</div>
	)
}

export default Day3Bouquet
