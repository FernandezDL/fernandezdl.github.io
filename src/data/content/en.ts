import type { LocalizedPortfolioContent } from "@/types/types";

export const enContent: LocalizedPortfolioContent = {
    navigation: {
        about: "About",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        education: "Education",
        contact: "Contact",
    },

    web: {
        navigation: {
            about: "About",
            skills: "Skills",
            projects: "Projects",
            experience: "Experience",
            contact: "Contact",
        },

        navbarSwitches: {
            area: {
                leftLabel: "Web",
                rightLabel: "Games",
                ariaLabel: "Switch development area",
            },
            theme: {
                leftLabel: "Light",
                rightLabel: "Dark",
                ariaLabel: "Switch color theme",
            },
            language: {
                leftLabel: "En",
                rightLabel: "Es",
                ariaLabel: "Switch language",
            },
        },

        nameSection: {
            role: "Full-Stack Developer",
            statement: "I'm a full-stack developer passionate about creating and bringing designs to life as faithfully as possible. I focus on visual detail, efficient implementation, and creating polished digital experiences that work as well as they look.",
            contactButton: "Contact",
            viewWorkButton: "View Work",
        },

        sections: [
			{header: "About", title: "A bit about me",},
			{header: "Skills", title: "Technical Toolkit",},
			{header: "Projects", title: "Selected Work",},
			{header: "Experience", title: "Work History",},
			{header: "Education", title: "Academic Background",},
			{header: "Contact", title: "Get in touch",},
		],


        about: {
            index: "About",
            title: "A bit about me",
            introduction:
                "I'm a Computer Science Engineering graduate and full-stack developer with a particular passion for front-end development. I enjoy turning visual concepts into polished, responsive interfaces that stay true to the original design.",
            approach:
                "My background in software development and digital design allows me to approach projects from both a technical and creative perspective. I value clean code, performance, usability, scalability, and the small details that make a digital product feel complete.",
            basedIn: "Based in",
            availability: "Available for",
            oportunities: "Open to opportunities",
            languages: "Languages",
        },

        contactSection: {
			text: "Open to full-time opportunities, freelance projects, and consulting work.",
			phone: "Phone",
			name: "Name",
			message: "Message",
            button: "Send Message",
		},

        footerSection: {
			madeBy: "Made with",
			button: "I also do games",
		},

        skills: [
            {number: 1, title: "Front-end", skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Angular", "Vue.js", "Tailwind CSS", "Bootstrap"]},
            {number: 2, title: "Back-end", skills: ["Node.js", "Express", "Python", "C#"]},
            {number: 3, title: "Design", skills: ["Adobe Photoshop", "Canva", "Figma"]},
            {number: 4, title: "Tools & Workflow", skills: ["GitHub", "Postman", "Microsoft 365", "Google Workspace"]}
        ],

        projects: [
            {
                number: 2,
                title: "Minesweeper Remake",
                description: "Windows XP's Minesweeper remake",
                image: "/Img/Minesweeper.png",
                tags: ["Angular", "TypeScript", "CSS3"],
                year: 2023,
                overview: "",
                problems: [],
                goals: {
                    description: "",
                    objectives: []
                },
                myRole: [],
                technologies: [],
                hostedLink: "",
                videos: [],
                githubLink: null,
                photos: null,
                members: null
            },
            {
                number: 1,
                title: "Cloning Duolingo",
                description: "Cloning a web page",
                image: "/Img/Duolingo.png",
                tags: ["CSS3", "HTML5", "Photoshop", "Babel"],
                year: 2023,
                overview: "",
                problems: [],
                goals: {
                    description: "",
                    objectives: []
                },
                myRole: [],
                technologies: [],
                hostedLink: "",
                videos: [],
                githubLink: null,
                photos: null,
                members: null
            },
            {
                number: 3,
                title: "Hamilmemory",
                description: "Hamilton-themed memory game",
                image: "/Img/Hamilmemory.png",
                tags: ["HTML5", "JavaScript", "CSS3"],
                year: 2023,
                overview: "",
                problems: [],
                goals: {
                    description: "",
                    objectives: []
                },
                myRole: [],
                technologies: [],
                hostedLink: "",
                videos: [],
                githubLink: null,
                photos: null,
                members: null
            }
        ],
        
        workExperience: [
            {company: "Papercut Studios - Student Project", position: "UI Artist - Technical Artist - 3D Prop Modeler", startDate: "Feb 2026", endDate: "Aug 2026", description: ["Responsible for 2D asset and graphic element creation", "Menu and UI implementation", "Creation and implementation of shaders and graphic elements", "3D prop modeling"]},
            {company: "Universidad del Valle de Guatemala", position: "Instructor", startDate: "2026", description: ["Instructor for the programming module of the “Women Creating Video Games” Certificate Program"]},
            {company: "Cerial Killer Games - Student Project", position: "Game Developer", startDate: "Nov 2025", endDate: "Feb 2026", description: ["Enemy AI Programmer"]},
            {company: "Estudio Faser", position: "Full-stack developer", startDate: "2025", description: ["Full-stack development", "API Development", "Database management"]},
            {company: "Spring Bus", position: "Front-end Developer", startDate: "2024", description: ["Front-end development"]},
            {company: "Universidad del Valle de Guatemala", position: "Teaching Assistant", startDate: "2023", endDate: "2025", description: ["Computer Organization and Assembler", "Effective Communication", "Research and Scientific Thinking", "Web Systems and Technologies", "Artificial Intelligence", "Operative Systems"]},
            {company: "Laudato Si' Movement", position: "Database Developer", startDate: "2023", description: ["Database planning", "Database development"]},
        ],

        academicExperience: [
            {institution: "Vancouver Film School", degree: "Programming for Games, Mobile, and Web Development", startDate: "Sep 2025", endDate: "Aug 2026"},
            {institution: "Universidad del Valle de Guatemala", degree: "Bachelor's Degree in Computer Science", startDate: "Jan 2021", endDate: "Nov 2025"},
            {institution: "Unity Learn", degree: "Junior Programmer", startDate: "2025"},
            {institution: "Instituto Tecnológico del Suroccidente", degree: "High School Diploma in Science and Humanities with a Focus on Computer Science", startDate: "2005", endDate: "2020"},
        ],

        tabTitles:[
            {shortTitle: "Overview"},
            {shortTitle: "Challenges"},
            {shortTitle: "My Role", title: "My role in the project"},
            {shortTitle: "Goals"},
            {shortTitle: "Technogies", title: "Technologies used"},
            {shortTitle: "Members", title: "Team members"},
        ],
    }, 

    games: {
        navigation: {
            about: "About",
            skills: "Skills",
            projects: "Projects",
            experience: "Experience",
            contact: "Contact",
        },

        navbarSwitches: {
            area: {
                leftLabel: "Web",
                rightLabel: "Games",
                ariaLabel: "Switch development area",
            },
            theme: {
                leftLabel: "Light",
                rightLabel: "Dark",
                ariaLabel: "Switch color theme",
            },
            language: {
                leftLabel: "En",
                rightLabel: "Es",
                ariaLabel: "Switch language",
            },
        },
        
        nameSection: {
            role: "Game Developer",
            statement: "I'm a game developer and technical artist passionate about creating polished, expressive, and engaging game experiences. I enjoy bridging the gap between art and programming, bringing creative ideas to life through interactive and visually cohesive experiences.",           
            contactButton: "Contact",
            viewWorkButton: "View Work",
        },

        sections: [
			{header: "About", title: "A bit about me",},
			{header: "Skills", title: "Technical Toolkit",},
			{header: "Projects", title: "Selected Work",},
			{header: "Experience", title: "Work History",},
			{header: "Education", title: "Academic Background",},
			{header: "Contact", title: "Get in touch",},
		],

        about: {
            index: "About",
            title: "A bit about me",
            introduction:
                "I'm a Computer Science Engineering graduate with specialized training in game programming from Vancouver Film School. My background combines software development, game development, and technical art, allowing me to approach projects from both a technical and creative perspective.",
            approach:
                "I have hands-on experience developing games in Unity, working on gameplay systems, UI, shaders, visual effects, and optimized game assets. I value clean implementation, performance, visual consistency, and the small details that contribute to a cohesive player experience.",
            basedIn: "Based in",
            availability: "Available for",
            oportunities: "Open to opportunities",
            languages: "Languages",
        },

        contactSection: {
			text: "Open to full-time opportunities, freelance projects, and consulting work.",
			phone: "Phone",
			name: "Name",
			message: "Message",
            button: "Send Message",
		},

        footerSection: {
			madeBy: "Made with",
			button: "I also do web development",
		},

        skills: [
            {number: 1, title: "Game Development", skills: ["Unity", "C#", "Python"]},
            {number: 2, title: "3D Art", skills: ["Blender", "Maya"]},
            {number: 3, title: "2D Art", skills: ["Adobe Photoshop", "Canva", "Krita"]},
			{number: 4, title: "Tools & Workflow", skills: ["GitHub", "Microsoft 365", "Google Workspace"]}
        ],

        projects: [
            // ----- PAPERCUT -----
            {
                number: 1,
                title: "Papercut",
                description: "3D Bullet Hell Game",
                image: "/Img/papercut2.png",
                tags: ["Unity", "C#", "Photoshop", "GitHub", "Blender"],
                year: 2026,
                overview: "PaperCut is a 3D over-the-shoulder slash-and-dash bullet hell game developed in Unity. Created as the final project for the Programming for Games, Web & Mobile program at Vancouver Film School, it offers a fast-paced experience of approximately 10 minutes.\n" +
                    "The game follows Susie, a seven-year-old who is pulled into a demonic realm made entirely of origami paper. Armed with a pair of giant magical scissors, she must fight her way through the realm to rescue Mr. Business - her stuffed teddy bear and best friend - and find her way back home.\n" +
                    "The project was developed by a six-person team over the course of six months. The first two months were dedicated to the pre-production phase, followed by four months of active development. My primary role in the project was UI & 2D artist, technical artist, and 3D prop modeler.\n",
                problems: [
                    {
                        title: "Maintain Gameplay Visibility",
                        description: "As a bullet hell game, PaperCut often presents the player with numerous enemies, projectiles, effects and environmental elements moving on screen simultaneously. One of the main UI challenges was providing all the information required during gameplay without obstructing the player’s view or distracting them from incoming threats.\n\n" +
                            "To address this challenge, we made the decision to minimize the number of traditional HUD elements and incorporated diegetic and gameplay-integrated indicators whenever possible. This allowed the interface to communicate essential information while preserving visibility and keeping the player focused on the action.\n\n" +
                            "In the first versions, the HUD had a crosshair that was made from a few different images that were configured to show where the player was shooting and to represented the boost they had left. This design was remade and the original crosshair was replaced with a shader-based solution which, unlike a static image, could be adjusted through parameters in the Inspector and controlled dynamically through code. Having this possibility and liberty allowed the crosshair to change its shape, behaviour, and even become animated according to different gameplay states while avoiding the need for multiple separate assets.\n\n",
                        id: "gameplay-visibility"
                    },
                    {
                        title: "Visual Identity",
                        description: "The game contains several scenes, menus, interface elements, and gameplay systems that need to feel as though they belong to the same world. The main challenge was maintaining visual consistency throughout the entire experience while reinforcing the demonic paper-realm setting.\n\n" +
                            "To achieve this, I leaned into the game’s book and paper themes and applied them consistently across the interface. HUD elements, menus, typography, and other graphical assets were designed to feel like parts of the same handmade storybook world.\n\n" +
                            "I also established a consistent color palette and typography throughout the different scenes. The interface primarily uses the same two shades of blue and two shades of pink associated with Little Susie. This visually connects the UI to her personality, tates, and imagination while giving the overall experience a recognizable identity.\n\n",
                        id: "visual-identity"
                    },
                    {
                        title: "Making Susie Stand Out from the World",
                        description: "From the beginning of the project, one of our main artistic goals was to make Little Susie visually distinct from the demonic paper realm. However, this contrast needed to remain consistent across the character, UI, effects, and surrounding environment.\n\n" +
                            "In addition to carrying Susie’s color palette into the interface, I incorporated small animated details to make the presentation feel more expressive and visually appealing. Colorful effects such as rainbows and glitter were used to emphasize her presence and reinforce the contrast between her playful personality and the muted, papery world around her.\n\n",
                        id: "susie-visibility"
                    }
                ],
                goals: {
                    description: "The main goal of PaperCut was to create an engaging, responsive, and polished 10-minute gameplay experience. To accomplish this, the project focused on three key objectives:",
                    objectives: ["Deliver smooth and satisfying combat and movement.", "Maintain stable performance throughout the experience, targeting an average of 60 FPS.", "Support Xbox controllers, PlayStation controllers, and keyboard-and-mouse input with consistent and responsive controls."]
                },
                myRole: [
                    {
                        title: "UI & 2D artist", tasks: ["Draw all assets used in the game", "Set up all menus in the game", "Set up UI in the main level", "Code a few UI elements", "Do tags and physical elements for the team"],
                        id: "ui-2d-art"
                    },
                    {
                        title: "Technical artist", tasks: ["Code and create shaders", "Implement the shaders in the game", "Code elements for the UI", "Write scripts to implement functionalities for some graphic elements"],
                        id: "tech-art"
                    },
                    {
                        title: "3D prop modeler", tasks: ["Search for references", "Model 3D props", "Set dress"],
                        id: "3d-modeler"
                    }
                ],
                technologies: ["Unity", "C#", "Shader graph and HLSL", "Git & Github", "Blender", "Maya", "Photoshop"],
                hostedLink: "https://vfs-gdpg.itch.io/papercut",
                githubLink: null,
                videos: ["https://www.youtube.com/watch?v=2lFxIiGFCng"],
                photos: ["/Img/Papercut/Papercut1.png", "/Img/Papercut/Papercut2.png", "/Img/Papercut/Papercut3.png"],
                members: [
                    {name:"Joel van der Lee", role:"Project manager - Level designer - Narrative designer"},
                    {name:"Vinicius Januzzi", role:"Gameplay programmer - UI programmer"},
                    {name:"Kiran Wood", role:"Enemy AI programmer"},
                    {name:"Paul Atwal", role:"Tech artist - Audio programmer - Tech designer"},
                    {name:"Angie Cole-Blais", role:"3D artist"},                    
                    {name:"Diana Fernandez", role:"UI & 2D artist - Technical artist - 3D prop modeler"},                    
                ]
            },

            // ----- THE LAST COURSE -----
            {
                number: 2,
                title: "The Last Course",
                description: "Top-Down Combat-Cooking Game",
                image: "/Img/TheLastCourse.png",
                tags: ["Unity", "C#", "GitHub"],
                year: 2026,
                overview: "The Last Course is a 3D Isometric Combat-Cooking game where Chef - the world's greatest chef - must cook and kill gastronomical ghouls in order to gain their abilities and heal his ever-fading health.",
                problems: [
                    {
                    id: "0",
                    title: "Enemy Identity and Combat Diversity", 
                    description: "One of the main challenges of the project was ensuring that each enemy had its own identity, not only through its visual appearance but also through its behavior and attack mechanics.\n\n"+
                        "It was necessary to define how each enemy would interact with the player, navigate the environment, and approach combat. If all enemies shared similar behavioral patterns, the combat experience could become repetitive and predictable.\n\n" +
                        "Therefore, the challenge was to develop enemies that presented different types of threats and encouraged players to adapt their strategies during combat encounters.",
                    },
                    {
                    id: "1",
                    title: "Enemy Behavior and Decision-Making", 
                    description: "Another challenge was translating each enemy's design concept into functional behavior systems within the game.\n\n" + 
                        "Each enemy required its own set of rules for movement, player detection, attacks, and reactions to the player's actions. This involved considering different scenarios and defining how enemies should respond to changes in the player's position and distance.\n\n" +
                        "The complexity increased for enemies that needed to alternate between different behaviors, such as approaching, attacking, and retreating, while ensuring smooth and consistent transitions that felt natural during combat." ,
                    },
                    {
                    id: "2",
                    title: "Time and Resource Constraints", 
                    description: "During the early stages of the project, five different enemies were originally planned. However, developing each enemy required collaboration across multiple disciplines, including game design, 3D modeling, rigging, animation, programming, and visual effects.\n\n" + 
                        "Due to these dependencies and the team's limited time and resources, maintaining the original scope posed a risk to both the quality and completion of the project.\n\n" + 
                        "The challenge was to find a balance between enemy variety, implementation complexity, and the team's production capacity without compromising the intended combat experience",
                    },
                ],
                goals: { 
                    description: "The main goal was to develop a dynamic and engaging combat experience through a variety of enemies that encourage players to adapt their strategies throughout the game. To accomplish this, the project focused on four key objectives:", 
                    objectives: [
                        "Design and implement enemies with distinct behaviors, movement patterns, and attack mechanics, giving each enemy a unique identity",
                        "Develop AI systems that allow enemies to respond dynamically to the player's position and movements",
                        "Create diverse combat encounters that encourage players to adapt their strategies based on each enemy's strengths, weaknesses, and attack patterns",
                        "Define a realistic development scope that balances gameplay variety, technical complexity, and available production resources without compromising the quality of the final experience"] 
                },
                myRole: [
                    {
                        title: "Enemy AI Programmer", 
                        tasks: ["Implementing enemy behavior and movement", "Develop enemy state machines"],
                        id: "enemy-programmer"
                    },
                ],
                technologies: ["Unity", "C#", "Shader graph and HLSL", "Git & Github", "Photoshop"],
                hostedLink: "https://mojo-jojoel.itch.io/the-last-course",
                githubLink: null,
                videos: ["https://youtu.be/_0N0nNfynUo"],
                photos: ["/Img/TheLastCourse/TLC1.png", "/Img/TheLastCourse/TLC2.png", "/Img/TheLastCourse/TLC3.png"],
                members: [
                    {name:"Joel van der Lee", role:"Project manager - Tech artist"},
                    {name:"Kiran Wook", role:"Gameplay programmer"},
                    {name:"Diana Fernández", role:"Enemy AI programmer"},
                    {name:"Paul Atwal", role:"Tech artist - Audio programmer - Tech designer"},
                    {name:"Zander Aguirre", role:"3D artist - Animator - Rigger"},                    
                    {name:"Luis Lozano", role:"Level designer"},                    
                ]
            },

            // ----- CONVERSATION ON THE SOFA -----
            {
				number: 4,
				title: "Conversation on the sofa",
				description: "Narrative desition game",
				image: "/Img/Conversation-on-the-sofa/conversation1.png",
				tags: ["Unity", "C#", "GitHub"],
				year: 2025,
				overview: "Conversation on the Sofa is a 3D, first person, interactive narrative experience about a difficult conversation between two people, Amy and Ethan. This is a short conversation game where the player makes choices that affect the tone and direction of the dialogue.",
				problems: [
                    {
                        id: "0",
                        title: "Limited Time + Limited Knowledge",
                        description: "One of the main challenges was the limited development time, as a fully functional game had to be designed, developed, and delivered within four days. Additionally, my experience in game development was very limited. Although I had a programming background from my university education, I had no more than four months of experience in game development and implementation.\n\n"+
                            "These limitations presented both a technical and creative challenge, as I needed to come up with an idea with a realistic scope that would allow me to make the most of my existing knowledge and available resources without compromising the quality of the final experience."
                    },
                    {
                        id: "1",
                        title: "Impostor Syndrome",
                        description: "Beyond the technical challenges, one of the greatest obstacles I faced during the development of the project was overcoming impostor syndrome. With limited experience in game development, I constantly found myself questioning my abilities and knowledge, especially when comparing myself to other participants who had more experience in the field.\n\n"+
                        "My insecurity and fear of not being up to the level of the competition led me to doubt the quality of my idea and my ability to develop it independently. This challenge involved not only bringing the idea to life but also learning to trust my abilities, recognize the value of my previous experience, and overcome my own perceived limitations."
                    }
                ],
				goals: {
					description: "The main goal of the project was to create an engaging narrative-driven game that explores the impact of conversations and personal decisions while working within the time and technical constraints of a Game Jam. To accomplish this, the project focused on three key objectives:",
					objectives: [
                        "Create an immersive narrative experience that encourages players to connect emotionally with the characters and their story", 
                        "Implement an interactive dialogue system in which the player's decisions influence the progression and outcome of the story", 
                        "Develop a complete, cohesive, and functional game within the limited timeframe, making effective use of existing knowledge and available resources"
                    ]
				},
				myRole: [
                    {
						title: "Solo programmer",
						tasks: [
							"Narrative design",
                            "Implementing gameplay",
							"Designing and implementing game mechanics",
                            "Developing the interactive dialogue system",
                            "Integrating narrative decisions",
                            "Creating and implementing user interface",
                            "Testing the game"
						],
						id: "solo"
					},
                ],
				technologies: [
                    "Unity",
					"C#",
					"Mixamo",
					"Git & GitHub",
					"Photoshop",
					"Meshy"
                ],
				hostedLink: "https://fernandezdl.itch.io/conversation-on-the-sofa",
				githubLink: "https://github.com/FernandezDL/conversation-on-the-sofa.git",
				videos: [],
				photos: [
					"/Img/Conversation-on-the-sofa/conversation1.png",
					"/Img/Conversation-on-the-sofa/conversation2.png",
					"/Img/Conversation-on-the-sofa/conversation3.png"
				],
				members: null
			},

            // ----- CARD-JITSU REMAKE -----
            {
                number: 3,
                title: "Card-Jitsu Remake",
                description: "Club Penguin's Game Remake",
                image: "/Img/Cardjitsu.png",
                tags: ["Python", "Photoshop", "Kivy"],
                year: 2023,
                overview: "This project is a 2D remake of Card-Jitsu,  the card-based minigame originally featured in the popular game Club Penguin. The game was created as the final project for the Artificial Intelligence class at Universidad del Valle de Guatemala. It offers an approximately two-minute gameplay experience that allows the player to compete against an AI-controlled opponent designed to provide a fair challenge that continuously improves its strategy through repeated matches.",
                problems: [
                    {
                        title: "A fair but challenging opponent",
                        description: "One of the mian problems identified in the original game was that the NPC opponent was impossible to defeat until the player would reach a certain level of game experience. For our remake, the main challenge was creating an AI agent capable of providing a difficult yet fair match, in which the player wouldn’t feel that the outcome was predetermined.\n\n" +
                            "To achieve this balance, we implemented a Q-Learning algorithm that allowed the agent to improve its strategy through trial and error. Rather than following a fixed set of predefined steps, the agent learned to evaluate different actions based on the game rules and their results during previous matches.\n\n" +
                            "The agent was initially trained through more than 40,000 simulated matches, and then with more than over 100 matches against real players, which helped the model adapt to decisions and patterns that were not necessarily represented during the simulations.\n\n",
                        id: "fair-opponent"
                    },
                    {
                        title: "The Agent's Strategy",
                        description: "Another important challenge was determining what behaviour the AI should prioritize. We considered two primary approaches: selecting actions that maximized its chances of winning or selecting safer actions that minimized its chances of losing.\n\n" +
                            "We ultimately decided to prioritize winning. This produced a more proactive opponent that actively worked toward a victory condition instead of repeatedly choosing defensive actions. It also made matches feel more dynamic and engaging for the player.\n\n",
                        id: "strategy"
                    },
                    {
                        title: "Managing Real-Time Graphics",
                        description: "This game contains multiple animated and interactive graphical elements that must be updated frequently during each match. Managing these continuous updates efficiently in Python was therefore an important technical consideration, particularly because poor rendering performance could negatively affect input responsiveness and the overall experience.\n\n" +
                            "After evaluating the available frameworks, we selected the Kivy library instead of PyGame. Kivy provided the performance and interface-management capabilities required to handle the game’s frequently updating visual elements while supporting the structure of the Front-End experience.\n\n",
                        id: "graphics"
                    }
                ],
                goals: {
                    description: "The main goal of the project was to recreate the nostalgic appeal of Card-Jitsu while delivering a fun, fair, and engaging experience for former Club Penguin players. To accomplish this, the project focused on three key objectives:",
                    objectives: ["Create a challenging AI opponent without making matches feel unfair or predetermined.", "Implement a Q-learning algorithm that allows the agent to continuously refine its strategy as more matches are played.", "Enable the agent to evaluate the current state of a match and select the action most likely to lead to victory."]
                },
                myRole: [
                    {
                        title: "Front-End developer", tasks: ["Set up the whole interface", "Set the characters animation", "Set up the moving parts", "Get and set up the images and visual effects", "Set up music"],
                        id: "front-end"
                    },
                    {
                        title: "Project manager", tasks: ["Set up tasks for the whole team", "Ensure good communication of all members", "Ensure the tasks are completed and submitted on time", "Write and check all the documentation", "Check the slides to ensure good quality", "Maintain good communication with the teacher throughout the project"],
                        id: "pm"
                    }
                ],
                technologies: ["Python", "Kivy", "Photoshop"],
                hostedLink: "",
                githubLink: "https://github.com/FernandezDL/Card-Jitsu_Remake",
                videos: ["https://www.youtube.com/watch?v=0QOLgaqp_Ck"],
                photos: [
					"/Img/Cardjitsu/cardjitsu1.png",
					"/Img/Cardjitsu/cardjitsu2.png",
					"/Img/Cardjitsu/cardjitsu3.png"
				],
                members: [
					{ name: "Daniel Morales" },
					{ name: "Jennifer Texcón" },
					{ name: "Emilio Solano" },
					{ name: "Brandon Sicay" },
					{ name: "Diana Fernández" },
				]
            }
        ],

        workExperience: [
            {company: "Papercut Studios - Student Project", position: "UI Artist - Technical Artist - 3D Prop Modeler", startDate: "Feb 2026", endDate: "Aug 2026", description: ["Responsible for 2D asset and graphic element creation", "Menu and UI implementation", "Creation and implementation of shaders and graphic elements", "3D prop modeling"]},
            {company: "Universidad del Valle de Guatemala", position: "Instructor", startDate: "2026", description: ["Instructor for the programming module of the “Women Creating Video Games” Certificate Program"]},
            {company: "Cerial Killer Games - Student Project", position: "Game Developer", startDate: "Nov 2025", endDate: "Feb 2026", description: ["Enemy AI Programmer"]},
            {company: "Estudio Faser", position: "Full-stack developer", startDate: "2025", description: ["Full-stack development", "API Development", "Database management"]},
            {company: "Spring Bus", position: "Front-end Developer", startDate: "2024", description: ["Front-end development"]},
            {company: "Universidad del Valle de Guatemala", position: "Teaching Assistant", startDate: "2023", endDate: "2025", description: ["Computer Organization and Assembler", "Effective Communication", "Research and Scientific Thinking", "Web Systems and Technologies", "Artificial Intelligence", "Operative Systems"]},
            {company: "Laudato Si' Movement", position: "Database Developer", startDate: "2023", description: ["Database planning", "Database development"]},
        ],

        academicExperience: [
            {institution: "Vancouver Film School", degree: "Programming for Games, Mobile, and Web Development", startDate: "Sep 2025", endDate: "Aug 2026"},
            {institution: "Universidad del Valle de Guatemala", degree: "Bachelor's Degree in Computer Science", startDate: "Jan 2021", endDate: "Nov 2025"},
            {institution: "Unity Learn", degree: "Junior Programmer", startDate: "2025"},
            {institution: "Instituto Tecnológico del Suroccidente", degree: "High School Diploma in Science and Humanities with a Focus on Computer Science", startDate: "2005", endDate: "2020"},
        ],

        tabTitles:[
            {shortTitle: "Overview"},
            {shortTitle: "Challenges"},
            {shortTitle: "My Role", title: "My role in the project"},
            {shortTitle: "Goals"},
            {shortTitle: "Technogies", title: "Technologies used"},
            {shortTitle: "Members", title: "Team members"},
        ],
    },
};