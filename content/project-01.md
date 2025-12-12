---
title: "Projeto 1: Farol de Trânsito Inteligente"
videoUrl: "d9jA7H-4T_0"
referenceUrl: "https://www.youtube.com/watch?v=d9jA7H-4T_0"
---

**Objetivo (O que vamos fazer):** Vamos construir um semáforo igual aos da rua! Ele vai ficar verde para os carros, mas quando o pedestre (você!) apertar o botão, ele vai ficar amarelo, vermelho e depois deixar você passar.

---

## 2. Lista de Peças
*Do seu inventário:*
*   1x Placa Arduino UNO
*   1x Protoboard 830 furos
*   1x Cabo USB
*   1x LED Vermelho
*   1x LED Amarelo
*   1x LED Verde
*   3x Resistores 220 Ohms (são os que têm faixas Vermelho-Vermelho-Marrom ou similar; protegem o LED)
*   1x Botão (Push-button)
*   6x Cabos Jumper Macho-Macho (cores variadas facilitam!)

*(Opcional - Impressão 3D): Uma base simples para segurar os 3 LEDs em pé como um poste.*

---

## 3. Esquema de Ligação (Wiring)

Vamos imaginar que a protoboard é nossa cidade. O Arduino fornece a energia.

**Os LEDs (Luzes do Trânsito):**
*   **LED Vermelho:** Perna longa (+) no pino **D10** do Arduino; Perna curta (-) no GND (através do resistor 220).
*   **LED Amarelo:** Perna longa (+) no pino **D9**; Perna curta (-) no GND (através do resistor 220).
*   **LED Verde:** Perna longa (+) no pino **D8**; Perna curta (-) no GND (através do resistor 220).

*Dica: Use a linha azul da protoboard para conectar todos os GNDs juntos.*

**O Botão (Pedestre):**
*   Um lado do botão: Conecte no pino **D2** do Arduino.
*   O outro lado do botão: Conecte no **GND**.
*   *Nota técnica:* Vamos usar um truque no código chamado `INPUT_PULLUP`, então não precisa de resistor extra para o botão agora. Simplifica a montagem!

---

## 4. Código Completo

Copie e cole este código na sua Arduino IDE.

```cpp
/*
  Projeto 1: Farol de Trânsito Inteligente
  Autor: Antigravity & [Seu Nome]
*/

// --- Configuração dos Pinos ---
const int pinoVermelho = 10;
const int pinoAmarelo = 9;
const int pinoVerde = 8;
const int pinoBotao = 2; // Botão do pedestre

void setup() {
  // Configura os pinos dos LEDs como SAÍDA (Output) - eles mandam luz
  pinMode(pinoVermelho, OUTPUT);
  pinMode(pinoAmarelo, OUTPUT);
  pinMode(pinoVerde, OUTPUT);

  // Configura o botão como ENTRADA (Input) com resistor interno ativado
  // Isso significa: Botão solto = LIGADO (HIGH), Botão apertado = DESLIGADO (LOW)
  pinMode(pinoBotao, INPUT_PULLUP);
}

void loop() {
  // 1. Estado Normal: Sinal Verde para os carros
  digitalWrite(pinoVerde, HIGH);
  digitalWrite(pinoAmarelo, LOW);
  digitalWrite(pinoVermelho, LOW);

  // 2. Verificar se alguém apertou o botão
  // Lembre-se: Low significa apertado por causa do INPUT_PULLUP
  if (digitalRead(pinoBotao) == LOW) {
    
    // Alguém quer atravessar! Vamos iniciar a sequência.
    
    // Espera um pouquinho antes de trocar (delay de segurança)
    delay(2000); 

    // Sinal Amarelo
    digitalWrite(pinoVerde, LOW);
    digitalWrite(pinoAmarelo, HIGH);
    delay(2000); // Fica amarelo por 2 segundos

    // Sinal Vermelho
    digitalWrite(pinoAmarelo, LOW);
    digitalWrite(pinoVermelho, HIGH);
    
    // Pedeste pode passar agora!
    delay(5000); // Fica vermelho por 5 segundos

    // (Opcional) Piscar o vermelho antes de voltar pro verde?
    // Vamos voltar direto para o verde no próximo loop
  }
}
```

---

## 5. Passo a Passo de Teste
1.  **Conecte o Arduino** no Mac com o cabo USB.
2.  **Selecione a placa** em *Tools > Board > Arduino Uno*.
3.  **Selecione a porta** em *Tools > Port* (geralmente algo como `/dev/cu.usbmodem...`).
4.  **Carregue o código** (botão seta para direita `->`).
5.  **Observe:** O LED Verde deve acender imediatamente.
6.  **Ação:** Aperte o botão e segure por meio segundo.
7.  **Resultado Esperado:** O Verde apaga > Amarelo acende (2s) > Vermelho acende (5s) > Volta pro Verde.

---

## 6. Erros Comuns e Como Depurar
*   **LED não acende:** Verifique se inverteu as pernas (a perna maior é o positivo). Verifique se o resistor está na mesma linha da perna do LED.
*   **Botão não funciona:** Tente apertar com mais força ou verifique se os fios do botão estão firmes. Se soltou o fio do GND, o Arduino pode achar que o botão está "flutuando".
*   **Tudo apagado:** O cabo USB está bem conectado? O LED "ON" na placa Arduino está aceso?

---

## 7. Extensões / Upgrades

### Upgrade 3D: O Poste Realista
Use a Creality K1 para imprimir um pequeno poste de semáforo.
*   Baixe um modelo "Traffic Light toy" no Thingiverse ou Printables.
*   Imprima em PLA cinza ou preto.
*   Encaixe os LEDs nos buracos e passe os fios por dentro do poste até a protoboard. Dá um visual muito mais profissional!

### Upgrade de Código: Modo Noturno
Adicione uma lógica: Se ninguém apertar o botão por 1 minuto, o semáforo entra em modo "Amarelo Piscante" para economizar energia, até alguém apertar o botão de novo.

---

## 8. Missão para Criança (Segura)
*   **(Seguro)** Escolher as cores dos LEDs na caixa.
*   **(Seguro)** Encaixar os LEDs na protoboard (são inofensivos).
*   **(Seguro)** Apertar o botão para testar o trânsito.
*   **(Atenção)** Explicar para ela que o resistor é o "freio" da eletricidade para não queimar o LED.

---

## 9. Estimativa
*   **Tempo:** 30–45 minutos.
*   **Resultado Visual:** Luzes coloridas trocando sequencialmente. Muito gratificante!
