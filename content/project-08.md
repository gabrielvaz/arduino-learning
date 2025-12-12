---
title: "Projeto 8: Controle Remoto IR (Mágico)"
videoUrl: "UwcYSJcn8uN"
referenceUrl: "https://www.youtube.com/watch?v=UwcYSJcn8uN"
---

**Objetivo:** Usar o controle remoto da TV da sua sala para controlar o Arduino. Apertar "1" acende a luz, apertar "Power" desliga tudo. É pura mágica! 🪄

---

## 2. Lista de Peças
*   Arduino UNO
*   1x Receptor Infravermelho (VS1838B - componente preto com 3 pernas e uma "grelha" na frente)
*   1x LED, 1x Buzzer
*   1x Controle Remoto (do kit ou da sua TV)

---

## 3. Esquema de Ligação

**Biblioteca Necessária:** Instale a **"IRremote"** (por shirriff ou arminjo) na Library Manager. *Atenção: A versão nova funciona diferente das antigas.*

**Receptor IR (Olhando de frente pra bolinha):**
1.  Perna Esquerda (OUT/S) -> Pino **D11**
2.  Perna Meio (GND) -> **GND**
3.  Perna Direita (VCC) -> **5V**

*(Confira no datasheet do seu componente se a ordem é essa mesmo, varia as vezes! Geralmente é OUT-GND-VCC)*

**Acessórios:**
*   LED no **D4**
*   Buzzer no **D5**

---

## 4. Código Completo

```cpp
/*
  Projeto 8: Controle Remoto
  Baseado na biblioteca IRremote v3+
*/

#include <IRremote.h>

const int pinoReceptor = 11;
const int pinoLED = 4;
const int pinoBuzzer = 5;

// Variável para guardar o comando recebido
// Você precisará descobrir os códigos do SEU controle primeiro!
// O código abaixo imprime o que recebe para você descobrir.

void setup() {
  Serial.begin(9600);
  IrReceiver.begin(pinoReceptor, ENABLE_LED_FEEDBACK);
  pinMode(pinoLED, OUTPUT);
  pinMode(pinoBuzzer, OUTPUT);
}

void loop() {
  if (IrReceiver.decode()) {
    // Imprime o código hexadecimal do botão
    Serial.println(IrReceiver.decodedIRData.command, HEX);
    
    // ATENÇÃO: Substitua '0x45' pelos códigos que aparecerem no seu Serial Monitor
    // Exemplo: Se aparecer '12', coloque 'case 0x12:'
    
    switch(IrReceiver.decodedIRData.command) {
      case 0x45: // Exemplo botão 1 (MUDAR ISSO)
        digitalWrite(pinoLED, HIGH);
        Serial.println("Luz Ligada!");
        tone(pinoBuzzer, 1000, 100);
        break;
        
      case 0x46: // Exemplo botão 2 (MUDAR ISSO)
        digitalWrite(pinoLED, LOW);
        Serial.println("Luz Desligada!");
        tone(pinoBuzzer, 500, 100);
        break;
        
      default:
        Serial.println("Botão desconhecido");
    }

    IrReceiver.resume(); // Prepara para receber o próximo
  }
}
```

---

## 5. Testes (Como descobrir os códigos)
1.  Upload do código.
2.  Abra o Serial Monitor.
3.  Aponte o controle e aperte um botão.
4.  Veja o código que aparece (ex: `12`, `FFA25D`, etc).
5.  Copie esse código e coloque no `case` do programa. Re-envie o código.

---

## 7. Extensões
*   **Casa Inteligente:** Use isso para ligar um ventilador (usando Relé) no futuro.

## 8. Missão
*   Apertar todos os botões para descobrir os "códigos secretos" que aparecem na tela.
