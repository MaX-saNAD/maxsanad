import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaGitAlt,
  FaWordpress,
} from 'react-icons/fa'

import {
  SiPostgresql,
  SiExpress,
  SiFigma,
  SiWebflow,
  SiElementor,
  SiTailwindcss,
} from 'react-icons/si'

const frontEndTools = [
  {
    name: 'HTML',
    icon: FaHtml5,
  },
  {
    name: 'CSS',
    icon: FaCss3Alt,
  },
  {
    name: 'JavaScript',
    icon: FaJs,
  },
  {
    name: 'React',
    icon: FaReact,
  },
  {
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
  },
]

const backEndTools = [
  {
    name: 'Node.js',
    icon: FaNodeJs,
  },
  {
    name: 'PostgreSQL',
    icon: SiPostgresql,
  },
  {
    name: 'Express',
    icon: SiExpress,
  },
]

const designTools = [
  {
    name: 'Figma',
    icon: SiFigma,
  },
  {
    name: 'GitHub',
    icon: FaGithub,
  },
  {
    name: 'Git',
    icon: FaGitAlt,
  },
]

const cmsTools = [
  {
    name: 'Webflow',
    icon: SiWebflow,
  },
  {
    name: 'Elementor',
    icon: SiElementor,
  },
  {
    name: 'WordPress',
    icon: FaWordpress,
  },
]

function ToolkitCategory({ title, tools }) {
  return (
    <div className="text-center">
      <h3 data-reveal className="heading text-3xl font-medium md:text-4xl">
        {title}
      </h3>

      <div className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-7">
        {tools.map(({ name, icon: Icon }) => (
          <div
            key={name}
            data-reveal="scale"
            className="group flex w-[75px] flex-col items-center"
          >
            <Icon
              aria-hidden="true"
              className="text-[3.25rem] text-secondary-highlighted transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
            />

            <span className="paragraph mt-2 whitespace-nowrap text-lg">
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function MyToolkit() {
  return (
    <section id="toolkit" className="section bg-primary-gradient">
      <div className="container ">
        {/* Section Header */}
        <header data-reveal className="text-center">
          <h2 className="heading text-5xl font-medium md:text-[3.5rem]">
            My Toolkit
          </h2>

          <p className="paragraph mt-4 text-xl">
            Built with modern technologies
          </p>
        </header>

        {/* Front-end */}
        <div className="mt-16">
          <ToolkitCategory title="Front-end" tools={frontEndTools} />
        </div>

        {/* Other Categories */}
        <div className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-3 md:gap-8">
          <ToolkitCategory title="Back-end" tools={backEndTools} />

          <ToolkitCategory title="Design & Tools" tools={designTools} />

          <ToolkitCategory title="CMS & Platforms" tools={cmsTools} />
        </div>
      </div>
    </section>
  )
}
