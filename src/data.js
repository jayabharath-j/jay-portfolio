import resumePdf from './assets/Jayabharath_J_CV.pdf?inline'
import portraitImage from './assets/portrait.webp?inline'
import portraitAsset from './assets/portrait.webp?url&no-inline'

export const profile = {
  name: 'Jayabharath J.', email: 'jayabharath.ai@gmail.com',
  github: 'https://github.com/jayabharath-j',
  linkedin: 'https://www.linkedin.com/in/mejayabharath/',
  phone: '+91 70105 65950', portrait: portraitImage, portraitFallback: portraitAsset, resume: resumePdf,
  location: 'Chennai, Tamil Nadu, India'
}
export const projects = [
  {id:'jobpilot', name:'JobPilot', title:'Job application tracker', type:'Featured', color:'violet', description:'A personal workspace for managing job applications, follow-ups and the entire job search process.', tech:['Python','Flask','MySQL','Bootstrap'], github:'https://github.com/jayabharath-j/JobPilot', live:'https://jobpilot-m66y.onrender.com/', features:['User authentication and dashboard','Application CRUD and status filters','Analytics and CSV export','Favorites and follow-up reminders'], objective:'Organize the job search in one place, making it easier to track applications and follow-ups without relying on scattered notes.', screenshot:''},
  {id:'traceit', name:'TraceIt', title:'Fitness & nutrition tracker', type:'Featured', color:'emerald', description:'A fitness tracking application that brings weight logs, nutrition and personal progress together.', tech:['Python','Flask','PostgreSQL'], github:'https://github.com/jayabharath-j/TraceIt', live:'https://traceit-1.onrender.com/', features:['User authentication','Personal fitness dashboard','Weight and nutrition tracking','Administrative tools'], objective:'Make it easier to record everyday fitness and nutrition information and revisit progress over time.', screenshot:''},
  {id:'rust-and-chrome', name:'Rust & Chrome', title:'Vintage motorcycle parts store', type:'In development', color:'rust', description:'An e-commerce concept for vintage motorcycle spare parts, with a catalogue and planned payment integration.', tech:['Django','React','MySQL','Razorpay'], github:'https://github.com/jayabharath-j/Rust-and-Chrome', features:['Planned vintage motorcycle catalogue','Planned authentication and email verification','Planned cart and checkout','Planned Razorpay test integration'], objective:'Build a dedicated shopping experience for classic motorcycle enthusiasts. This project is still in development.', screenshot:''},
  {id:'smart-file-automation', name:'Smart File Automation', title:'Python automation', type:'Internship', color:'blue', description:'A Python project designed to automate repetitive file organization tasks.', tech:['Python'], github:'https://github.com/jayabharath-j/CodeAlpha-Task-Automation', features:['File organization','Automation scripts','Filesystem operations'], objective:'Explore how Python can reduce repetitive manual work through practical automation.', screenshot:''},
  {id:'basic-chatbot', name:'Basic Chatbot', title:'Web chatbot', type:'Internship', color:'pink', description:'A lightweight chatbot application built with Flask during the CodeAlpha internship.', tech:['Python','Flask'], github:'https://github.com/jayabharath-j/CodeAlpha_Basic-Chatbot', features:['Web interface','Python-based response logic','Flask application'], objective:'Practice building an interactive web application using Python and Flask.', screenshot:''}
]
export const skills=[
  {name:'Languages',icon:'Code2',items:[['Python','python'],['JavaScript','javascript']]},
  {name:'Frontend',icon:'Layout',items:[['HTML5','html5'],['CSS3','css3'],['Bootstrap','bootstrap'],['React','react']]},
  {name:'Backend',icon:'Server',items:[['Flask','flask'],['Django','django']]},
  {name:'Databases',icon:'Database',items:[['MySQL','mysql'],['PostgreSQL','postgresql']]},
  {name:'Developer tools',icon:'Terminal',items:[['Git','git'],['GitHub','github'],['VS Code','vscode']]},
  {name:'Core concepts',icon:'Layers',items:[['OOP',''],['REST APIs',''],['JSON','json']]}
]
export const services=[
  ['Globe','Website development','Responsive business websites, landing pages and personal portfolios.'],
  ['Layers','Full-stack development','Custom web experiences with application logic and database integration.'],
  ['Server','Backend & APIs','Server-side functionality, REST APIs and integrations.'],
  ['Workflow','Business automation','Python scripts that help simplify repetitive workflows.'],
  ['ShoppingCart','E-commerce development','Product catalogues, store interfaces and payment integration.'],
  ['Wrench','Website maintenance','Bug fixes, content updates and practical website improvements.']
]

// Public project repositories verified on the GitHub profile on 2026-12-15; omit generic Git practice repositories.
// Existing project cards cover JobPilot, TraceIt, and the two primary CodeAlpha repositories.
export const archiveProjects = [
  {repo:'CodeAlpha_BasicChatbot',name:'Basic Chatbot',category:'Internship',language:'Python',description:'Additional public repository for the CodeAlpha chatbot.',variant:true},
  {repo:'portfolio',name:'Personal Portfolio',category:'Web development',language:'HTML',description:'My earlier personal portfolio website.'},
  {repo:'Number_Guesser_using_Flask',name:'Flask Number Guesser',category:'Web development',language:'Python · Flask',description:'A browser-based higher-or-lower guessing game with feedback and animated responses.'},
  {repo:'selenium-clicker-bot',name:'Selenium Clicker Bot',category:'Automation',language:'Python · Selenium',description:'An automated button-clicking bot that stops when the target score is reached.'},
  {repo:'miles_to_km_converter',name:'Miles to Kilometers Converter',category:'Desktop tools',language:'Python · Tkinter',description:'A graphical unit converter built using Python and Tkinter.'},
  {repo:'password-generator',name:'Password Generator',category:'Python tools',language:'Python',description:'Generates random passwords from letters, numbers and symbols.'},
  {repo:'Treasure-Island-Python',name:'Treasure Island (Python)',category:'Games',language:'Python',description:'A text-based adventure where choices determine whether the player finds hidden treasure.'},
  {repo:'Treasure-Island',name:'Treasure Island',category:'Games',language:'Python',description:'Another public repository for the text-based treasure adventure.'},
  {repo:'roshambo-game',name:'Rock Paper Scissors',category:'Games',language:'Python',description:'A beginner-friendly rock, paper, scissors game using Python and random choice.'},
  {repo:'Dice-Roller',name:'Dice Roller',category:'Games',language:'Python',description:'A simple Python dice-rolling program.'},
  {repo:'Number-Guessing-Game',name:'Number Guessing Game',category:'Games',language:'Python',description:'A simple number guessing game built with Python.'},
  {repo:'OnlineCarRental',name:'Online Car Rental',category:'Web development',language:'PHP',description:'An earlier car rental web project.'},
  {repo:'carrental',name:'Car Rental',category:'Web development',language:'',description:'An additional car rental repository.'},
]
