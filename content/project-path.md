# Trilha de Aprendizado Arduino: Pai e Filha Makers

Esta trilha foi desenhada para crianças de ~8 anos, com progressão gradual de dificuldade, resultados visuais imediatos e uso criativo do inventário disponível.

## Nível 1: Fundamentos Mágicos (Luzes e Botões)
*Foco: Entender como o Arduino "pensa", ligar LEDs e usar botões.*

1.  **Farol de Trânsito Inteligente**
    *   **Objetivo:** Criar um semáforo que funciona sozinho e muda quando o pedestre aperta o botão.
    *   **Componentes:** LEDs (V/A/V), Botão, Resistores.
    *   **Efeito:** Luzes trocam na sequência correta. "Pedestre" aperta e o sinal fecha para os carros.

2.  **Balada de Luzes (Sequencial)**
    *   **Objetivo:** Controlar múltiplos LEDs criando efeitos de "holofote" ou "corrida".
    *   **Componentes:** 6+ LEDs variados, Resistores.
    *   **Efeito:** As luzes dançam em padrões diferentes que a criança pode escolher no código.

3.  **Luz Noturna Anti-Monstro**
    *   **Objetivo:** Uma luz que acende sozinha quando o quarto fica escuro.
    *   **Componentes:** LDR (Sensor de Luz), LED RGB (ou comum), Resistores.
    *   **Efeito:** Apagou a luz do quarto -> O LED acende suavemente (ou muda de cor).

4.  **O Grande Botão de Alarme**
    *   **Objetivo:** Criar um sistema de alerta sonoro e visual.
    *   **Componentes:** Botão, Buzzer Ativo, LED Vermelho.
    *   **Efeito:** Apertou o botão -> Sirene toca e luz pisca (estilo alarme de incêndio de brincadeira).

## Nível 2: Interação e Sensores (O Mundo Real)
*Foco: Ler o ambiente e interagir com sons e movimentos basicos.*

5.  **Mini Piano Eletrônico**
    *   **Objetivo:** Criar um teclado musical simples.
    *   **Componentes:** 4 Botões, Buzzer Passivo.
    *   **Efeito:** Cada botão toca uma nota diferente (Dó, Ré, Mi, Fá).

6.  **Termômetro de Humor**
    *   **Objetivo:** Mostrar se está calor ou frio usando cores.
    *   **Componentes:** Sensor DHT11, LED RGB.
    *   **Efeito:** Frio = Azul, Agradável = Verde, Quente = Vermelho.

7.  **Alarme de Terremoto (ou Gaveta Secreta)**
    *   **Objetivo:** Detectar movimento ou vibração proibida.
    *   **Componentes:** Sensor de Inclinação (SW-200D) ou Vibração, Buzzer, LED.
    *   **Efeito:** Se mexer na caixa/protoboard, o alarme dispara.

8.  **Controle Mágico de TV**
    *   **Objetivo:** Acender luzes usando o controle remoto da TV de casa.
    *   **Componentes:** Receptor IR, Controle Remoto, LEDs.
    *   **Efeito:** Apertar '1' acende azul, '2' acende vermelho, 'Power' desliga tudo.

## Nível 3: Engenharia Criativa (Movimento e Lógica)
*Foco: Motores, displays e lógica um pouco mais complexa.*

9.  **Cancela de Estacionamento Automática**
    *   **Objetivo:** Uma cancela que abre quando o "carro" é detectado (ou botão).
    *   **Componentes:** Servo Motor 9g, Botão (ou Sensor de Distância se tivéssemos, usaremos Botão ou IR).
    *   **Efeito:** Braço do servo sobe 90 graus e desce suavemente.
    *   **Extra 3D:** Imprimir a cancela e o poste.

10. **A Maçaneta Segura (Cofre)**
    *   **Objetivo:** Um sistema que só abre com a senha certa.
    *   **Componentes:** Teclado Matricial 4x4, Servo Motor (tranca), LEDs (Vermelho/Verde).
    *   **Efeito:** Digita senha certa -> Servo gira (destranca) e LED verde acende. Senha errada -> Buzzer toca.

11. **Radar de Estacionamento Visual**
    *   **Objetivo:** Mostrar o nível de alguma coisa (água ou luz) em um gráfico de barras.
    *   **Componentes:** Sensor de Nível de Água (ou Potenciômetro), Display de LEDs (usando vários LEDs ou o Módulo Bar Graph se tiver, senão LEDs soltos).
    *   **Efeito:** Quanto mais água no copo, mais LEDs acendem.

12. **O Robô Explorador (Chassi 2WD)**
    *   **Objetivo:** Montar a base do robô e fazê-lo andar em padrões pré-programados.
    *   **Componentes:** Kit Chassi 2WD, Ponte H (se não tiver no kit, improvisar com Relé ou Transistor apenas Ligar/Desligar, ou focar na montagem mecânica e lógica de controle simples). *Nota: Verificaremos a necessidade de driver motor extra.*
    *   **Efeito:** Robô anda para frente, gira e faz um "8".

---
*Todos os projetos incluirão sugestões de peças impressas em 3D para dar acabamento profissional.*
