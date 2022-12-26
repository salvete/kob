package com.kob.backend.consumer.utils;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * @description:
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Cell {
    public int x;
    public int y;

    public boolean isSame(Cell another) {
        return x == another.x && y == another.y;
    }
}
