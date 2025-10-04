import type { EventsData, SdgColorMap } from './types';
import { CodeIcon, LightbulbIcon, MessageSquareIcon } from './components/icons';

export const sdgColors: SdgColorMap = {
    1: '#E5243B', 3: '#4C9F38', 4: '#C5192D', 5: '#FF3A21',
    7: '#FCC30B', 8: '#A21942', 9: '#FD6925', 11: '#FD9D24',
    13: '#3F7E44', 14: '#0A97D9', 15: '#56C02B', 16: '#00689D', 17: '#19486A'
};

export const events: EventsData = {
    day1: [
      {
        title: 'TechTangle',
        subtitle: 'Entangling Creativity with Sustainable Technology',
        type: 'MATLAB Workshop',
        icon: CodeIcon,
        description: 'TechTangle is the exciting event of our MATLAB workshop, designed to encourage participants to create mini-models that address real-world sustainability challenges. Participants will use MATLAB to develop innovative solutions to environmental or societal problems.',
        outcome: 'This workshop will provide students with practical experience in modeling and algorithm development, valuable for academic projects and professional work in engineering, research, and data science.',
        sdgs: [4, 9],
        color: '#00a8cc'
      },
      {
        title: 'MIND',
        subtitle: 'AI for Sustainable Innovation',
        type: 'Generative AI Workshop',
        icon: LightbulbIcon,
        description: 'MIND is an exciting workshop that dives into the world of Generative AI and its transformative potential. Participants will explore how AI can be used to solve sustainability problems, highlighting ethical considerations and responsible AI usage.',
        outcome: 'This workshop will equip students with in-demand skills, inspire innovative thinking, and prepare them for future roles in AI-driven fields by providing hands-on experience with cutting-edge tools.',
        sdgs: [4, 9],
        color: '#667eea'
      },
      {
        title: 'Converge',
        subtitle: 'Clashing Ideas, Building a Sustainable Future',
        type: 'Expert Panel Discussion',
        icon: MessageSquareIcon,
        description: 'Converge is an engaging and intellectually stimulating event. This event offers participants a chance to focus on sustainable development challenges in the life of Engineering Students, starting with expert panel discussions on critical global issues.',
        outcome: 'This event will inspire students to think critically, ask meaningful questions, and broaden their understanding of emerging challenges by connecting classroom learning to real-world applications.',
        sdgs: [7, 9, 13, 17],
        color: '#f093fb'
      }
    ],
    day2: [
      {
        title: 'AlgoArena',
        subtitle: 'Coding for a Sustainable Tomorrow',
        type: 'Coding Competition',
        icon: CodeIcon,
        description: 'AlgoArena is a two-round coding competition. The first round will test basic debugging skills, while the second round challenges participants to develop complex coding solutions for environmental or societal problems. Any programming language can be used.',
        outcome: 'This challenge will sharpen programming and problem-solving skills in a competitive environment, preparing participants for technical challenges in their careers.',
        sdgs: [7, 9, 13, 17],
        color: '#4facfe'
      },
      {
        title: 'InnoVision',
        subtitle: 'Innovating for a Greener Future',
        type: 'Idea Pitching Event',
        icon: LightbulbIcon,
        description: 'InnoVision is a vibrant idea pitching event where selected teams present their ideas through a business model. Teams will pitch on sustainable, innovative ideas that address SDGs 1, 3, 11, 14, 15, focusing on sustainability, circular economy, and renewable energy.',
        outcome: 'This event helps build essential skills like pitching, planning, and collaboration, while motivating students to think outside the box and find practical solutions to real-world problems.',
        sdgs: [1, 3, 11, 14, 15],
        color: '#43e97b'
      },
      {
        title: 'Word Warriors',
        subtitle: 'Debating the future of Sustainability',
        type: 'Debate Contest',
        icon: MessageSquareIcon,
        description: 'Word Warriors is a debate contest tackling current issues related to SDGs 5, 8, & 16. Topics include: "Does women empowerment really exist?", "Does AI implementation affect the economy?", and "Is giving cruel punishments really a solution?".',
        outcome: 'This event develops critical thinking, public speaking, teamwork, and logical reasoning by engaging students in meaningful discussions on pressing global issues.',
        sdgs: [5, 8, 16],
        color: '#fa709a'
      }
    ]
  };
