import projectLink1 from '../images/project-van.png'
import projectLink2 from '../images/project-horizon.webp'
import projectLink3 from '../images/project-ticTacToe.png'
import projectLink4 from '../images/sort.webp'
import projectLink5 from '../images/project-chef.png'
import projectLink6 from '../images/project-tenzie.png'
import projectLink7 from '../images/project-clone.png'


export default function Projects(){

    const projects = [
        {id: 1,
            title: 'Vanlife',
            image: `${projectLink1}`,
            description: 'The project utilizes React Router to create a seamless, single-page application (SPA) experience with complex routing requirements, and using Miraje.js for dummy backend.',
            techStack: 'HTML, CSS, JSX, REACT, REACT ROUTER, MIRAGE.JS',
            liveLink: 'https://vanlife-three-beryl.vercel.app/',
            viewCode: 'https://github.com/DeepakSingh9999/Vanlife'
        },
        
        {id: 2,
            title: 'Wild Horizon API',
            image: `${projectLink2}`,
            description: `Wild Horizons is a minimalist yet powerful REST-style API that lets you discover some of the world's most unusual, breathtaking, and mysterious destinations. Built using pure Node.js to showcase strong fundamentals and clean architecture.`,
            techStack: 'JavaScript, Node.js',
            liveLink: 'https://wild-horizons-eight.vercel.app/api',
            viewCode: 'https://github.com/DeepakSingh9999/WildHorizons'
        },
        
        {id: 3,
            title: 'AI Tic Tac Toe',
            image: `${projectLink3}`,
            description: `A command-line implementation of the classic Tic-Tac-Toe game featuring an intelligent AI opponent powered by the Minimax algorithm. The AI calculates optimal moves recursively, making it completely unbeatable you can either tie or lose!`,
            techStack: 'Python',
            liveLink: 'https://github.com/DeepakSingh9999/AI-Tic-Tac-Toe',
            viewCode: 'https://github.com/DeepakSingh9999/AI-Tic-Tac-Toe'
        },
        
        {id: 4,
            title: 'Sorting Visualizer',
            image: `${projectLink4}`,
            description: 'Built an interactive React sorting visualizer for Merge, Quick, Heap, & Bubble algorithms, verified for 100% accuracy against native JavaScript sorting using an async animation engine with auxiliary tracking arrays to sync recursive index shifts and color states without breaking DOM references.',
            techStack: 'HTML, CSS, JSX, REACT, REACT ROUTER',
            liveLink: 'https://github.com/DeepakSingh9999/',
            viewCode: 'https://github.com/DeepakSingh9999/'
        },
        
        {id: 5,
            title: 'Chef Gemini',
            image: `${projectLink5}`,
            description: 'This project sends a user provided set of ingredients to the Gemini API, which processes the input and responds with a creative recipe suggestion in Markdown, which then is displayed on frontend.',
            techStack: 'HTML, CSS, JSX, REACT, MARKDOWN',
            liveLink: 'https://chef-gemini-379n.vercel.app/',
            viewCode: 'https://github.com/DeepakSingh9999/Chef-Gemini'
        },
        
        {id: 6,
            title: 'Tenzie Game',
            image: `${projectLink6}`,
            description: 'A fun and simple dice game built with React. The goal is to roll until all dice show the same number. You can hold dice between rolls to lock their values and strategically reach victory! Interactive elements are enhanced with ARIA labels to improve accessibility for screen reader users.',
            techStack: 'HTML, CSS, JSX, REACT, ARIA',
            liveLink: 'https://tenzie-game-theta.vercel.app/',
            viewCode: 'https://github.com/DeepakSingh9999/Tenzie-Game'
        },

        {id: 7,
            title: 'Google Frontend Clone',
            image: `${projectLink7}`,
            description: 'This project is a frontend-only clone of Google’s search interfaces. It replicates the design and functionality of Google Search, Google Image Search, Google Advanced Search.',
            techStack: 'HTML, CSS, JAVASCRIPT',
            liveLink: 'https://search-clone-drab.vercel.app/',
            viewCode: 'https://github.com/DeepakSingh9999/Search-Clone'
        },
        

    ];

    return(
        <section aria-labelledby="projects-heading">
        <div className="section-heading">
            <h2 id="projects">Projects</h2>
        </div>
        <div className="project-container center">

            {projects.map((project) => {
                return(
                    <article key={project.id} className={`project edges ${project.id % 2 === 0 ? "left-animation" : "right-animation"}`}>
                        <img src={project.image}  className="project-image" alt="Project Image" loading="lazy"></img>
                        <div className="text-area">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                            <p className="tech-stack"><b>Tech-stack:</b>{project.techStack}</p>
                            <div className="project-buttons">
                            <button onClick={() => window.open(`${project.liveLink}`, "_blank")} aria-label={`View live demo of ${project.title}`}>Live link</button>
                            <button onClick={() => window.open(`${project.viewCode}`, "_blank")} aria-label={`View code of ${project.title}`}>View Code</button>
                            </div>
                        </div>
                    </article>
                )
            })}
            
        </div>
        </section>
    )
}
