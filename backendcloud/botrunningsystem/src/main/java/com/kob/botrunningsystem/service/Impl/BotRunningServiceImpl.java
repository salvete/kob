package com.kob.botrunningsystem.service.Impl;

import com.kob.botrunningsystem.service.BotRunningService;
import com.kob.botrunningsystem.service.Impl.utils.BotPoll;
import org.springframework.stereotype.Service;

/**
 * @description:
 */
@Service
public class BotRunningServiceImpl implements BotRunningService {

    public final static BotPoll botPoll = new BotPoll();

    @Override
    public String addBot(Integer userId, String botCode, String input) {
        System.out.println("add bot:" + userId + " " + botCode + " " + input);
        botPoll.addBot(userId, botCode, input);
        return "add bot success!";
    }
}
