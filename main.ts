radio.setFrequencyBand(67) //0-83
radio.setTransmitPower(5) //0-7 dBm
radio.setGroup(67); //0-255
type States = "ready" | "running" | "end"
let state: States = "ready"
let start: number = 0
let endTime : number = 0
let actualLight: number = 0;
let referenceLight: number = 0;
let tresholdLight: number = 30;

for (let i = 1; i < 6; i += 1) {
    actualLight += input.lightLevel()
}
referenceLight = actualLight /= 5;

basic.forever(function () {
    actualLight = input.lightLevel();
    if (state === "ready") {
        if (referenceLight - actualLight > tresholdLight) {
            start = control.millis()
            state = "running"
            radio.sendString("running")
            }
    }
})
input.onButtonPressed(Button.A, function() {
    if (state === "running") {
        state = "end"
        radio.sendString("end")
    }
})
input.onButtonPressed(Button.B, function () {
    if (state === "end") {
        state = "ready"
        radio.sendString("ready")
    }
})
radio.onReceivedString(function (receivedString: string) {
    if (receivedString === "running") {
        state = "running"
    }

    if (receivedString === "end") {
        state = "end"
    }

    if (receivedString === "ready") {
        state = "ready"
    }
})
basic.forever(function () {
    if (state === "end") {
        basic.showNumber(endTime)
    }
})