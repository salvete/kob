import { AcGameObject } from "./AcGameObject";
import { Wall } from "./Wall";

export class GameMap extends AcGameObject{
    constructor(ctx, parent){
        super();

        //画布
        this.ctx = ctx;
        //父组件
        this.parent = parent;

        //每个小方块的变长(正方形)
        this.L = 0;

        this.rows = 13;
        this.cols = 13;
        
        // GameMap先创建，所以墙会覆盖原来的颜色
        this.inner_walls_count = 20;
        this.walls = []
    }

    // 开始：先创造一个连通的、带障碍物的图
    start(){
        for (let i = 0; i < 1000; i ++){
            if (this.create_walls())
                break;
        }
    }

    check_connection(g, sx, sy, tx, ty){
        if (sx == tx && sy == ty)
            return true;
        g[sx][sy] = true;
        let dx = [-1,0,1,0], dy = [0,1,0,-1];
        for (let i = 0; i < 4; i ++){
            let x = sx + dx[i];
            let y = sy + dy[i];
            if (!g[x][y] && this.check_connection(g, x, y, tx, ty))
                return true;
        }
        return false;
    }

    // 创造墙，墙对象会加入到全局的数组中，进行绘制，将坐标保存在Wall对象中，然后存入walls
    create_walls(){
        const g = []

        for (let r = 0; r < this.rows; r ++){
            g[r] = []
            for (let c = 0; c < this.cols; c ++){
                g[r][c] = false;
            }
        }
        // 创建墙
        for (let r = 0; r < this.rows; r ++)
            g[r][0] = g[r][this.cols-1] = true;

        for (let c = 0; c < this.cols; c ++)
            g[0][c] = g[this.rows-1][c] = true;

        // 创建障碍物
        for (let i  = 0; i < this.inner_walls_count; i ++){
            for (let j = 0; j < 1000; j ++){
                let r = parseInt(Math.random() * this.rows);
                let c = parseInt(Math.random() * this.cols);
                if (g[r][c] || g[c][r]) continue;
                // 左下、右上角的位置空出来
                if (r == this.rows - 2 && c == 1 || r == 1 && c == this.cols - 2)
                    continue;
                g[r][c] = g[c][r] = true;
                break;
            }
        }

        //判断是否连通
        const copy_g = JSON.parse(JSON.stringify(g));
        if (!this.check_connection(copy_g, this.rows - 2, 1, 1, this.cols - 2)) return false;

        for (let r = 0; r < this.rows; r ++){
            for (let c = 0; c < this.cols; c ++){
                if (g[r][c])
                    this.walls.push(new Wall(r,c,this));
            }
        }
        return true;
    }

    // 更新画布的长宽
    update_size(){
        this.L = parseInt(Math.min(this.parent.clientWidth / this.cols, this.parent.clientHeight / this.rows));
        this.ctx.canvas.width = this.L * this.cols;
        this.ctx.canvas.height = this.L * this.rows;
    }

    // 更新函数，重写父类函数
    update(){
        this.update_size();
        this.render();
    }

    render(){
        const color_even = '#AAD751', color_odd = '#A2D149';

        for (let r = 0; r < this.rows; r ++){
            for (let c = 0; c < this.cols; c ++){
                if ((r + c) % 2 == 0)
                {
                    this.ctx.fillStyle = color_even;
                }
                else{
                    this.ctx.fillStyle = color_odd;
                }

                this.ctx.fillRect(c*this.L, r*this.L, this.L, this.L);
            }
        }
    }
}