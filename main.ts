radio.onReceivedNumber(function (receivedNumber) {
    otherChoice = receivedNumber
})
input.onButtonPressed(Button.A, function () {
    localChoice = randint(1, 3)
    if (localChoice == 1) {
        basic.showIcon(IconNames.Square)
    } else if (localChoice == 2) {
        basic.showIcon(IconNames.Scissors)
    } else {
        basic.showIcon(IconNames.SmallSquare)
    }
    radio.sendNumber(localChoice)
})
let localChoice = 0
let otherChoice = 0
radio.setGroup(1)
basic.forever(function () {
    if (localChoice != 0 && otherChoice != 0) {
        basic.pause(2000)
        if (localChoice == otherChoice) {
            basic.showString("D")
        } else if (localChoice == 1 && otherChoice == 3 || localChoice == 2 && otherChoice == 1 || localChoice == 3 && otherChoice == 2) {
            basic.showString("W")
        } else {
            basic.showString("L")
        }
        localChoice = 0
        otherChoice = 0
    }
})
