package com.alldreamers.backend.security;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@Profile("prod")
public class SecurityScheduler {

    private static final Logger logger = LoggerFactory.getLogger(SecurityScheduler.class);

    @Autowired
    private AntiDebugger antiDebugger;

    @Value("${spring.profiles.active:dev}")
    private String activeProfile;

    @Scheduled(fixedRate = 300000)
    public void performSecurityCheck() {
        if (!"prod".equals(activeProfile)) {
            return;
        }

        logger.debug("Performing scheduled security check");

        if (antiDebugger.isDebuggerAttached()) {
            logger.error("SECURITY: Debugger detected during scheduled check");
            System.exit(1);
        }

        if (antiDebugger.hasDebugAgents()) {
            logger.error("SECURITY: Debug agent detected during scheduled check");
            System.exit(1);
        }

        if (antiDebugger.isDebugPortOpen()) {
            logger.error("SECURITY: Debug port detected during scheduled check");
            System.exit(1);
        }
    }

    @Scheduled(fixedRate = 60000)
    public void monitorSystemActivity() {
        if (!"prod".equals(activeProfile)) {
            return;
        }

        if (antiDebugger.detectTimingAnomaly()) {
            logger.warn("SECURITY: Timing anomaly detected - possible debugging attempt");
        }
    }
}
