const AC_GAME_OBJECTS = []

export class AcGameObject {
    constructor() {
        // 一旦声明对象，则加入其中
        AC_GAME_OBJECTS.push(this);
        this.has_called_start = false;
        this.timedelta = 0;
    }

    start() { //第一次调用

    }

    update() { //每一帧调用,除了第一帧

    }

    on_destroy() { //删除之前执行

    }

    destroy() {
        this.on_destroy();
        for (let i in AC_GAME_OBJECTS) {
            if (this === AC_GAME_OBJECTS[i]) {
                AC_GAME_OBJECTS.splice(i);
                break;
            }
        }
    }
}

let lastTimeStamp; //上一次执行时刻


const step = (timestamp) => {

    for (let obj of AC_GAME_OBJECTS) {
        if (!obj.has_called_start) {
            obj.start();
            obj.has_called_start = true;
        } else {
            obj.timedelta = timestamp - lastTimeStamp;
            obj.update();
        }
    }

    lastTimeStamp = timestamp;
    requestAnimationFrame(step);
}

requestAnimationFrame(step);