const rootSelector = '[data-js-timer]'
class Timer {
    selectors = {
        start: '[data-js-timer-start]',
        stop: '[data-js-timer-stop]',
        reset: '[data-js-timer-reset]'
    }
    stateClasses = {
        isActive: 'is-active'
    }
    state = {
        timerId: null,
        sec: 0,
        min: 0,
        hour: 0,
    }

    constructor(rootElement) {
        this.rootElement = rootElement
        this.startElement = this.rootElement.querySelector(this.selectors.start)
        this.stopElement = this.rootElement.querySelector(this.selectors.stop)
        this.resetElement = this.rootElement.querySelector(this.selectors.reset)
        this.timerElement = this.rootElement.querySelector('[data-js-timer-update]')
        this.bindEvents()
    }

    updateTimerDisplay() {
        const {hour,min,sec} = this.state
        const h = String(hour).padStart(2, '0')
        const m = String(min).padStart(2, '0')
        const s = String(sec).padStart(2, '0')
        this.timerElement.textContent = `${h}:${m}:${s}`
    }
    onStartButtonClick = () => {
            if(this.state.timerId) return;

            this.state.timerId = setInterval(() => {
            this.state.sec++
            if(this.state.sec === 60) {
                this.state.sec = 0
                this.state.min++
            }
            if(this.state.min === 60) {
                this.state.min = 0
                this.state.hour++
            }
            this.updateTimerDisplay()
        },1000)
    }

    onStopButtonClick = () => {
        clearInterval(this.state.timerId)
        this.state.timerId = null;
    }

    onResetButtonClick = () => {
        clearInterval(this.state.timerId);
        this.state.timerId = null
        this.state.sec = 0
        this.state.min = 0
        this.state.hour = 0
        this.updateTimerDisplay()
    }


    bindEvents() {
        this.startElement.addEventListener('click', this.onStartButtonClick)
        this.stopElement.addEventListener('click', this.onStopButtonClick)
        this.resetElement.addEventListener('click', this.onResetButtonClick)
    }
}
const rootElement = document.querySelector(rootSelector)
new Timer(rootElement)
