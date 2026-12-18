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
    basic.pause(100)
}
referenceLight = actualLight / 5;

basic.forever(function () {
    actualLight = input.lightLevel();
    if (state === "ready") {
        if (referenceLight - actualLight > tresholdLight) {
            start = control.millis()

            basic.showLeds(`
            # . # . #
            . # # # .
            . . # . .
            . # . # .
            # . . . #
            `)
            state = "running"
            radio.sendString("running")
            }
    }
})
input.onButtonPressed(Button.A, function() {
    if (state === "running") {
        endTime = control.millis() - start
        state = "end"
        radio.sendString("end")
        basic.showIcon(IconNames.No,1000)
        
    }
})
input.onButtonPressed(Button.B, function () {
    if (state === "end") {
        state = "ready"
        radio.sendString("ready")
        basic.showLeds(`
        . . . . #
        . . . # .
        # . # . .
        . # . . .
        . . . . .
        `)
        basic.pause(500)
        basic.clearScreen()
    }
})
radio.onReceivedString(function (receivedString: string) {
    if (receivedString === "end") {
        endTime = control.millis() - start
        state = "end"
        basic.showLeds(`
        # . . . #
        . # . # .
        . . # . .
        . # . # .
        # . . . #
        `)
    }

    if (receivedString === "ready") {
        state = "ready"
        basic.showLeds(`
        . . . . #
        . . . # .
        # . # . .
        . # . . .
        . . . . .
        `)
    }
})
input.onButtonPressed(Button.AB, function() {
    basic.showNumber(endTime)
})

