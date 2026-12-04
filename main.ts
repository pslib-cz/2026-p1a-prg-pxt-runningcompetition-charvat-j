radio.setFrequencyBand(0); //0-83
radio.setTransmitPower(4); //0-7 dBm

radio.setGroup(0); //0-255

type States = "ready" | "running" | "finish";
let state: States = "ready";

//todo