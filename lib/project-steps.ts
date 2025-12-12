export interface Step {
    title: string;
    description: string;
    image?: string;
}

export const PROJECT_STEPS: Record<string, Step[]> = {
    "01": [
        {
            title: "Visão Geral",
            description: "Este é o esquema completo do projeto. Use a imagem para se guiar durante a montagem.",
            image: "/assets/steps/project-01-wiring.png"
        },
        {
            title: "Passo 1: Energizar a Protoboard",
            description: "Conecte um fio do GND do Arduino na linha azul (negativa) da protoboard. Isso facilitará a conexão de todos os componentes.",
            image: "/assets/steps/project-01-wiring.png"
        },
        {
            title: "Passo 2: Conectar os LEDs",
            description: "Coloque os LEDs na protoboard. O Vermelho vai no Pino 10, Amarelo no 9 e Verde no 8. A perna menor (cátodo) de cada um deve ser conectada ao GND (linha azul) usando um resistor de 220 Ohms.",
            image: "/assets/steps/project-01-wiring.png"
        },
        {
            title: "Passo 3: Conectar o Botão",
            description: "Conecte um lado do botão no Pino 2 do Arduino e o outro lado no GND (linha azul). Não precisamos de resistor aqui pois usaremos o pull-up interno do Arduino.",
            image: "/assets/steps/project-01-wiring.png"
        },
        {
            title: "Passo 4: Finalizar e Testar",
            description: "Conecte o Arduino no computador com o cabo USB, selecione a porta correta na IDE e carregue o código. Pressione o botão para ver o semáforo funcionar!",
            image: "/assets/steps/project-01-wiring.png"
        }
    ]
};
