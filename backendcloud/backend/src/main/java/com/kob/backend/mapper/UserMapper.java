package com.kob.backend.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.kob.backend.pojo.User;
import org.apache.ibatis.annotations.Mapper;

/**
 * @description:
 */
@Mapper
//对应User
public interface UserMapper extends BaseMapper<User> {
}
