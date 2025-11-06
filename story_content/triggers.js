function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5u2tShbxcTH":
        Script1();
        break;
      case "5dfqTboIQiT":
        Script2();
        break;
      case "6OrJqcRIDKX":
        Script3();
        break;
      case "6d4WgtVeXca":
        Script4();
        break;
      case "5YmUftB7Q9c":
        Script5();
        break;
      case "5xCiWmnwzdc":
        Script6();
        break;
      case "6SnfoJuiMGj":
        Script7();
        break;
      case "6Ef0qkvhTO5":
        Script8();
        break;
      case "5wX6on6gLso":
        Script9();
        break;
      case "6PuT8zEijPE":
        Script10();
        break;
      case "6PjBzLTuUMW":
        Script11();
        break;
      case "6KG2PJ8eWHb":
        Script12();
        break;
      case "6IRjRlohmOt":
        Script13();
        break;
      case "6IWtYNr8vFV":
        Script14();
        break;
      case "5rXQBI6qXGU":
        Script15();
        break;
      case "5kDW0el95Hp":
        Script16();
        break;
      case "6NUGbz2CBt6":
        Script17();
        break;
      case "6VlkWlqgQOf":
        Script18();
        break;
      case "6LJfx9UI1PQ":
        Script19();
        break;
      case "5utrhX2GNEp":
        Script20();
        break;
      case "5eRyCU8xmT3":
        Script21();
        break;
      case "6KLhXdFaAwc":
        Script22();
        break;
      case "6niTqyzF3TU":
        Script23();
        break;
      case "6dzGI8sDSQh":
        Script24();
        break;
      case "6n7WcJfTN7E":
        Script25();
        break;
      case "60pp43HGr0q":
        Script26();
        break;
      case "5oTuDglGhQ1":
        Script27();
        break;
      case "6otp8CjrIBd":
        Script28();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const target = object('6YVtnKXKjvC');
const duration = 750;
const easing = 'ease-out';
const id = '5odhm4RTcLc';
const shakeAmount = 5;
player.addForTriggers(
id,
target.animate(
[ {translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('5eTUUhQPBuW');
const duration = 750;
const easing = 'ease-out';
const id = '6WQgfEYtZRG';
const shakeAmount = 5;
player.addForTriggers(
id,
target.animate(
[ {translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('6lCWCkCuhB6');
const duration = 750;
const easing = 'ease-out';
const id = '6X8ooyA37rF';
const shakeAmount = 5;
player.addForTriggers(
id,
target.animate(
[ {translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('64fSA27iqcW');
const duration = 750;
const easing = 'ease-out';
const id = '5vbUfeCCzFk';
const shakeAmount = 5;
player.addForTriggers(
id,
target.animate(
[ {translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  player.once(() => {
const target = object('6pHf4Tobcvh');
const duration = 750;
const easing = 'ease-out';
const id = '69ydk4mWF3V';
const growAmount = 0.1;
const delay = 30750;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script6 = function()
{
  const target = object('6pHf4Tobcvh');
const duration = 750;
const easing = 'ease-out';
const id = '6il52CcO9MA';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function()
{
  const target = object('6pHf4Tobcvh');
const duration = 750;
const easing = 'ease-out';
const id = '69ydk4mWF3V';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script8 = function()
{
  player.once(() => {
const target = object('6QoPhPzYNPo');
const duration = 750;
const easing = 'ease-out';
const id = '69ydk4mWF3V';
const growAmount = 0.1;
const delay = 8750;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script9 = function()
{
  const target = object('6QoPhPzYNPo');
const duration = 750;
const easing = 'ease-out';
const id = '6il52CcO9MA';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script10 = function()
{
  const target = object('6QoPhPzYNPo');
const duration = 750;
const easing = 'ease-out';
const id = '69ydk4mWF3V';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script11 = function()
{
  player.once(() => {
const target = object('5YtC97y1wf4');
const duration = 750;
const easing = 'ease-out';
const id = '69ydk4mWF3V';
const growAmount = 0.1;
const delay = 12000;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script12 = function()
{
  const target = object('5YtC97y1wf4');
const duration = 750;
const easing = 'ease-out';
const id = '6il52CcO9MA';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script13 = function()
{
  const target = object('5YtC97y1wf4');
const duration = 750;
const easing = 'ease-out';
const id = '69ydk4mWF3V';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script14 = function()
{
  const target = object('6hpzaqHMhea');
const duration = 750;
const easing = 'ease-out';
const id = '6PWV7EE3ayq';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script15 = function()
{
  player.once(() => {
const target = object('6hpzaqHMhea');
const duration = 750;
const easing = 'ease-out';
const id = '6PWV7EE3ayq';
const growAmount = 0.2;
const delay = 9500;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script16 = function()
{
  const target = object('6hpzaqHMhea');
const duration = 750;
const easing = 'ease-out';
const id = '6il52CcO9MA';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script17 = function()
{
  const target = object('6hpzaqHMhea');
const duration = 750;
const easing = 'ease-out';
const id = '6PWV7EE3ayq';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script18 = function()
{
  player.once(() => {
const target = object('5sY8fom9EOp');
const duration = 750;
const easing = 'ease-out';
const id = '5xKo10DVA7L';
const growAmount = 0.2;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script19 = function()
{
  const target = object('5sY8fom9EOp');
const duration = 750;
const easing = 'ease-out';
const id = '6il52CcO9MA';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script20 = function()
{
  const target = object('5sY8fom9EOp');
const duration = 750;
const easing = 'ease-out';
const id = '5xKo10DVA7L';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script21 = function()
{
  player.once(() => {
const target = object('6Bjuum18Frn');
const duration = 750;
const easing = 'ease-out';
const id = '69ydk4mWF3V';
const growAmount = 0.1;
const delay = 31750;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script22 = function()
{
  const target = object('6Bjuum18Frn');
const duration = 750;
const easing = 'ease-out';
const id = '6il52CcO9MA';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script23 = function()
{
  const target = object('6Bjuum18Frn');
const duration = 750;
const easing = 'ease-out';
const id = '69ydk4mWF3V';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script24 = function()
{
  player.once(() => {
const target = object('6QzriYJZovz');
const duration = 750;
const easing = 'ease-out';
const id = '68CxcIvFgEp';
const growAmount = 0.2;
const delay = 1250;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script25 = function()
{
  const target = object('6QzriYJZovz');
const duration = 750;
const easing = 'ease-out';
const id = '6il52CcO9MA';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script26 = function()
{
  const target = object('6QzriYJZovz');
const duration = 750;
const easing = 'ease-out';
const id = '68CxcIvFgEp';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
