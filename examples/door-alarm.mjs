// A door alarm on the mock backend: no board needed. Run `npm run example`.
import { createHardware, MockBackend } from "../dist/index.js";

const backend = new MockBackend();
const hardware = createHardware({ backend });
const hex = (bytes) => Buffer.from(bytes).toString("hex");

const door = await hardware.gpio.open({ pin: 4, mode: "input" });
const led = await hardware.gpio.open({ pin: 17, mode: "output" });
const modem = await hardware.uart.open({ port: "mock:modem", baudRate: 115200 });

console.log(`backend: ${hardware.backend}`);

for (const open of [false, true]) {
  backend.setInputValue(4, open); // stands in for the real door switch
  const isOpen = await door.read();
  await led.write(isOpen);
  console.log(`door ${isOpen ? "open  -> LED on" : "closed -> LED off"}`);
  if (isOpen) await modem.write(new TextEncoder().encode("ALARM\n"));
}

const sent = backend.getUartWrittenData("mock:modem");
console.log(`UART sent: ${JSON.stringify(Buffer.concat(sent).toString())}`);

backend.injectUartData("mock:modem", new TextEncoder().encode("OK"));
const reply = await modem.read({ timeoutMs: 1000 });
console.log(`UART reply: ${new TextDecoder().decode(reply)}`);

// Answer like a sensor with ID 0x68 at register 0x75.
backend.setSpiResponder(0, 0, (tx) => Uint8Array.of(0, tx[0] === 0xf5 ? 0x68 : 0));
const sensor = await hardware.spi.open({ bus: 0, chipSelect: 0, clockHz: 1_000_000 });
console.log(`SPI f500 -> ${hex(await sensor.transfer(Uint8Array.of(0xf5, 0)))}`);

await hardware.close();
await led.write(false).catch((error) => console.log(`after close: ${error.name}`));
