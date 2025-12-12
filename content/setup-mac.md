# Configurando o Arduino no Mac

Vamos preparar seu Mac para programar o Arduino. É super rápido!

## 1. Instalar a Arduino IDE

O "Arduino IDE" é o programa onde escrevemos o código e enviamos para a placa.

1.  Acesse [arduino.cc/en/software](https://www.arduino.cc/en/software).
2.  Baixe a versão para **Mac OS X** (escolha "Apple Silicon" se seu Mac for M1/M2/M3, ou "Intel" se for mais antigo).
3.  Arraste o ícone do Arduino para sua pasta `Applications`.

## 2. Instalar o Driver (Se necessário)

Para placas genéricas (como a que vem na maioria dos kits), as vezes o Mac precisa de um driver chamado **CH340**.

1.  Conecte o Arduino no Mac.
2.  Abra a Arduino IDE.
3.  Vá em `Tools` > `Port`.
4.  Se você vir algo como `/dev/cu.usbmodem...` ou `/dev/cu.usbserial...`, **está tudo pronto!**
5.  Se não aparecer nada, você precisará baixar o driver CH340 para Mac (busque por "CH340 mac driver github").

## 3. Testando a Conexão

1.  Na Arduino IDE, selecione sua placa:
    *   Vá em `Tools` > `Board` > `Arduino Uno`.
2.  Selecione a porta:
    *   Vá em `Tools` > `Port` e selecione a porta USB.
3.  Abra o exemplo "Blink":
    *   `File` > `Examples` > `01.Basics` > `Blink`.
4.  Clique no botão de seta para a direita `➔` (Upload).
5.  Se o LED na placa começar a piscar e aparecer "Done uploading", **SUCESSO!**

## Dicas para Mac

*   **Adaptador USB-C:** Como você tem um cabo USB-C para USB-B, a conexão deve ser direta e mais estável do que usar adaptadores.
*   **Permissões:** Se o Mac perguntar se o Arduino pode acessar acessórios USB, diga **Sim (Allow)**.
