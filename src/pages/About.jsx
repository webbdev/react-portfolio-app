import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import banner from '../assets/images/london.jpg'

const about = {
	img: "",
	intro_1: "Hi, I'm Tanya,",
	introParagraph: [
		"a Frontend & Product Engineer based in London, UK, with commercial experience creating seamless, user-friendly digital experiences.",
		"I specialise in responsive, accessible websites and web apps built with React, Next.js and TypeScript. I turn designs into polished, fast interfaces that are easy to use on any device, from landing pages to full online stores.",
		"I also build AI-powered features with Python, FastAPI and LLMs, including chat assistants and product recommendations, and I use automated tests to check that AI answers are accurate."
	],
	skillsFrontend: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind\u00a0CSS', 'HTML', 'CSS/SCSS'],
	skillsBackend: ['Python', 'FastAPI', 'Node.js', 'LLM integration (Gemini)', 'Prompt design', 'Evals', 'SQL'],
	skillsTools: ['Git', 'Jest', 'Figma', 'Sanity', 'Shopify', 'BigCommerce', 'Accessibility']
}

// Drawn as an SVG because iPhones show the "✔" character as an emoji without our colour
const SkillTick = () => (
	<span className="shrink-0 flex items-center justify-center w-[22px] h-[22px] md:w-[25px] md:h-[25px] mt-[2px] mr-4 border-2 border-black rounded-full text-red">
		<svg className="w-3 h-3 md:w-[14px] md:h-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
			<path d="M4 13l5 6L20 5" />
		</svg>
	</span>
)

const About = () => {
	const { isFadingOut } = useOutletContext() || {};
	const [imageLoaded, setImageLoaded] = useState(false)

	// Use window scroll instead of target ref to avoid React ref conflicts
	const { scrollY } = useScroll()
	const scale = useTransform(scrollY, [0, 600], [1, 1.15])

	return (
		<section
			id="about"
			className={`container text-[16px] md:text-[18px] leading-[1.6] ${
				isFadingOut ? 'animate-fadeOut' : 'animate-fadeIn'
			}`}
		>
			<div className="pt-[70px] md:pt-[113px] mb-[40px] md:mb-[66px] xl:mb-[80px]"></div>

			<div className='border-b border-black grid grid-cols-1 md:grid-cols-2 md:gap-8 lg:gap-16 xl:gap-16 pb-12 md:pb-20'>

				{/* IMAGE */}
				<div className="md:pr-10 lg:pr-14">
					<div
						className="hidden md:block overflow-hidden w-full max-w-[382px] max-h-[680px]"
						style={{ backgroundColor: "#e8e8e8" }}
					>
						<motion.img
							src={banner}
							alt="London"
							style={{ scale }}
							initial={{ opacity: 0 }}
							animate={{ opacity: imageLoaded ? 1 : 0 }}
							transition={{ duration: 0.8, ease: "easeOut" }}
							onLoad={() => setImageLoaded(true)}
							className="w-full h-full object-cover block"
						/>
					</div>
				</div>

				{/* TEXT */}
				<div className="lg:pl-6">
					<div className="flex h-full">
						<div className="md:mt-[5px] lg:mt-[10%] xl:mt-[15%]">
							<h1 className="text-[28px] md:text-[46px] lg:text-[50px] mb-5 md:mb-6">
								{about.intro_1}
							</h1>
							<div className="max-w-[90%]">
								{about.introParagraph.map((intro_par, index) =>
								<p key={index} className="mb-3">{intro_par}</p>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>

			<div id="skills" className="pt-12 md:pt-16 pb-16 md:pb-24">
				<h2 className="group text-[28px] md:text-[46px] lg:text-[50px] mb-8 md:mb-10 text-center">
					<span className='relative'>
						My Technical Skills
						<span className="absolute left-0 -bottom-1 w-0 h-[2px] md:h-[4px] bg-red transition-all duration-300 group-hover:w-full"></span>
					</span>
				</h2>

				<div className="grid md:grid-cols-3 gap-6 xl:gap-8">
					<div className="bg-white border border-gray-100 shadow-sm hover:shadow-lg rounded-lg px-6 pt-9 lg:pt-12 pb-10 lg:pb-14 transition-shadow duration-500">
						<div className='flex flex-col justify-center pl-[14%] md:pl-0 lg:pl-[14%]'>
							<h3 className="text-lg text-left font-bold mb-5 lg:mb-6">Frontend</h3>
							<div className='flex justify-start'>
								<ul className="grid gap-4 lg:gap-5 text-left">
									{about.skillsFrontend.map((skill, index) =>
										<li key={index} className="flex">
											<SkillTick />
											<span>{skill}</span>
										</li>
									)}
								</ul>
							</div>
						</div>
					</div>

					<div className="bg-white border border-gray-100 shadow-sm hover:shadow-lg rounded-lg px-6 pt-9 lg:pt-12 pb-10 lg:pb-14 transition-shadow duration-300">
						<div className='flex flex-col justify-center pl-[14%] md:pl-0 lg:pl-[14%]'>
							<h3 className="text-lg text-left font-bold mb-5 lg:mb-6">Backend & AI</h3>
							<div className='flex justify-start'>
								<ul className="grid gap-4 lg:gap-5 text-left">
									{about.skillsBackend.map((skill, index) =>
										<li key={index} className="flex">
											<SkillTick />
											<span>{skill}</span>
										</li>
									)}
								</ul>
							</div>
						</div>
					</div>

					<div className="bg-white border border-gray-100 shadow-sm hover:shadow-lg rounded-lg px-6 pt-9 lg:pt-12 pb-10 lg:pb-14 transition-shadow duration-300">
						<div className='flex flex-col justify-center pl-[14%] md:pl-0 lg:pl-[14%]'>
							<h3 className="text-lg text-left font-bold mb-5 lg:mb-6">Tools & <span className="whitespace-nowrap">E-commerce</span></h3>
							<div className='flex justify-start'>
								<ul className="grid gap-4 lg:gap-5 text-left">
									{about.skillsTools.map((skill, index) =>
										<li key={index} className="flex">
											<SkillTick />
											<span>{skill}</span>
										</li>
									)}
								</ul>
							</div>
						</div>
					</div>
				</div>
			</div>

		</section>
	)
}

export default About