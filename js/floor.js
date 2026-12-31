// The factory floor on the home page: the shift whistle, the stop button, and
// robots that answer back. The drawing works without any of this, so the
// buttons stay hidden until this file has wired them up.
const floor = document.getElementById('floor');
const whistle = document.getElementById('whistle');
const lineSwitch = document.getElementById('line-switch');
const caption = document.getElementById('floor-caption');
const say = floor.querySelector('.floor-say');

const showShift = () => {
    const night = floor.dataset.shift === 'night';
    whistle.textContent = night ? 'Blow the morning whistle' : 'Blow the quitting whistle';
    caption.textContent = night
        ? 'Night shift. The bots read the error logs. I read the back of my eyelids. You can still bother them.'
        : "Day shift. Click a robot to ask what it's doing. It will have an answer.";
};
showShift();
whistle.hidden = false;
whistle.addEventListener('click', () => {
    if (floor.dataset.shift === 'night') delete floor.dataset.shift;
    else floor.dataset.shift = 'night';
    showShift();
});

lineSwitch.hidden = false;
lineSwitch.addEventListener('click', () => {
    const stopped = floor.classList.toggle('is-stopped');
    lineSwitch.textContent = stopped ? 'Start the line' : 'Stop the line';
});

let asked = null;
let turn = 0;
floor.querySelectorAll('.floor-robot').forEach((robot) => {
    const lines = JSON.parse(robot.dataset.lines);
    robot.hidden = false;
    robot.addEventListener('click', () => {
        turn = asked === robot ? turn + 1 : 0;
        asked = robot;
        say.style.left = robot.dataset.sayLeft + '%';
        say.style.top = robot.dataset.sayTop + '%';
        say.textContent = lines[turn % lines.length];
        // On a phone the drawing scrolls sideways, and the bubble can land past the edge.
        say.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
});
