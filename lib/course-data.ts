import { LucideIcon, Rocket, Cpu, Bot, Lightbulb } from "lucide-react";

export interface SubModule {
    id: string;
    title: string;
    description: string;
    type: "project" | "video" | "reading";
    projectId?: string; // Links to /projects/[id]
    videoUrl?: string; // For embedded videos
    duration?: string;
}

export interface Module {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
    items: SubModule[];
}

export const COURSE_MODULES: Module[] = [
    {
        id: "module-0",
        title: "Módulo 0: Introdução ao Arduino",
        description: "Antes de começar, vamos entender como tudo funciona!",
        icon: Lightbulb,
        items: [
            {
                id: "intro-what-is-arduino",
                title: "O que é o Arduino?",
                description: "Um vídeo incrível do Manual do Mundo explicando tudo.",
                type: "video",
                videoUrl: "https://www.youtube.com/embed/nL34zDtpkp8", // Manual do Mundo - O que é Arduino
                duration: "10 min",
            },
            {
                id: "intro-board-anatomy",
                title: "Conhecendo a Placa",
                description: "Entenda o que é cada pecinha na sua placa Arduino.",
                type: "reading",
                duration: "5 min",
            },
        ],
    },
    {
        id: "module-1",
        title: "Módulo 1: Primeiros Passos",
        description: "Dominando as luzes e botões.",
        icon: Rocket,
        items: [
            {
                id: "proj-01",
                title: "01. Farol Inteligente",
                description: "Seu primeiro circuito! Controle o trânsito.",
                type: "project",
                projectId: "01",
                duration: "30 min",
            },
            {
                id: "proj-02",
                title: "02. Balada de Luzes",
                description: "Crie uma sequência de luzes incrível.",
                type: "project",
                projectId: "02",
                duration: "30 min",
            },
            {
                id: "proj-03",
                title: "03. Luz Noturna Automática",
                description: "Acende sozinha quando escurece!",
                type: "project",
                projectId: "03",
                duration: "40 min",
            },
            {
                id: "proj-04",
                title: "04. Botão de Alarme",
                description: "Cuidado! Não aperte esse botão!",
                type: "project",
                projectId: "04",
                duration: "35 min",
            },
        ],
    },
    {
        id: "module-2",
        title: "Módulo 2: Dominando Sensores",
        description: "Fazendo o Arduino sentir o mundo.",
        icon: Cpu,
        items: [
            {
                id: "proj-05",
                title: "05. Piano Eletrônico",
                description: "Toque músicas com botões.",
                type: "project",
                projectId: "05",
                duration: "45 min",
            },
            {
                id: "proj-06",
                title: "06. Termômetro de Humor",
                description: "Está quente ou frio?",
                type: "project",
                projectId: "06",
                duration: "40 min",
            },
            {
                id: "proj-07",
                title: "07. Alarme de Vibração",
                description: "Detecta qualquer movimento suspeito.",
                type: "project",
                projectId: "07",
                duration: "40 min",
            },
            {
                id: "proj-08",
                title: "08. Controle Remoto IR",
                description: "Comande tudo à distância.",
                type: "project",
                projectId: "08",
                duration: "50 min",
            },
        ],
    },
    {
        id: "module-3",
        title: "Módulo 3: Automação e Robótica",
        description: "Criando máquinas inteligentes.",
        icon: Bot,
        items: [
            {
                id: "proj-09",
                title: "09. Cancela Automática",
                description: "Controle de acesso com Servo Motor.",
                type: "project",
                projectId: "09",
                duration: "50 min",
            },
            {
                id: "proj-10",
                title: "10. Cofre com Senha",
                description: "Proteja seus segredos.",
                type: "project",
                projectId: "10",
                duration: "60 min",
            },
            {
                id: "proj-11",
                title: "11. Radar Visual",
                description: "Detectando objetos próximos.",
                type: "project",
                projectId: "11",
                duration: "60 min",
            },
            {
                id: "proj-12",
                title: "12. Base de Robô",
                description: "O início do seu robô autônomo.",
                type: "project",
                projectId: "12",
                duration: "1 hora",
            },
        ],
    },
];
