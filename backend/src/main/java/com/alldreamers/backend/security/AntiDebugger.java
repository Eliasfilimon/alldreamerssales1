package com.alldreamers.backend.security;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.lang.management.ManagementFactory;
import java.lang.management.RuntimeMXBean;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.util.List;

@Component
public class AntiDebugger {

    private static final Logger logger = LoggerFactory.getLogger(AntiDebugger.class);
    
    @Value("${spring.profiles.active:dev}")
    private String activeProfile;
    
    private static final int[] DEBUG_PORTS = {5005, 8000, 9000};
    private static final long TIMING_THRESHOLD_MS = 100;
    private static final String[] SUSPICIOUS_JARS = {
        "idea_rt.jar",
        "debugger-agent.jar",
        "intellij",
        "eclipse",
        "netbeans"
    };

    @EventListener(ApplicationReadyEvent.class)
    public void checkForDebugger() {
        if (!"prod".equals(activeProfile)) {
            return;
        }

        logger.info("Initiating anti-debugging security checks...");

        if (isDebuggerAttached()) {
            handleDebuggerDetection("JVM debugger detected");
            return;
        }

        if (hasDebugAgents()) {
            handleDebuggerDetection("Debug agent detected");
            return;
        }

        if (isDebugPortOpen()) {
            handleDebuggerDetection("Debug port is open");
            return;
        }

        if (isSuspiciousEnvironment()) {
            handleDebuggerDetection("Suspicious environment detected");
        }

        logger.info("Anti-debugging checks completed");
    }

    public boolean isDebuggerAttached() {
        RuntimeMXBean runtimeMXBean = ManagementFactory.getRuntimeMXBean();
        List<String> inputArguments = runtimeMXBean.getInputArguments();

        for (String arg : inputArguments) {
            if (arg.contains("-agentlib:jdwp") || 
                arg.contains("-Xrunjdwp") ||
                arg.contains("-Xdebug") ||
                arg.contains("-agentlib:hprof")) {
                return true;
            }
        }
        return false;
    }

    public boolean hasDebugAgents() {
        RuntimeMXBean runtimeMXBean = ManagementFactory.getRuntimeMXBean();
        List<String> inputArguments = runtimeMXBean.getInputArguments();

        for (String arg : inputArguments) {
            for (String suspiciousJar : SUSPICIOUS_JARS) {
                if (arg.toLowerCase().contains(suspiciousJar.toLowerCase())) {
                    return true;
                }
            }
        }

        String classPath = runtimeMXBean.getClassPath();
        for (String suspiciousJar : SUSPICIOUS_JARS) {
            if (classPath.toLowerCase().contains(suspiciousJar.toLowerCase())) {
                return true;
            }
        }

        return false;
    }

    public boolean isDebugPortOpen() {
        for (int port : DEBUG_PORTS) {
            if (isPortOpen("localhost", port, 100)) {
                return true;
            }
        }
        return false;
    }

    private boolean isPortOpen(String host, int port, int timeout) {
        try (Socket socket = new Socket()) {
            socket.connect(new InetSocketAddress(host, port), timeout);
            return true;
        } catch (IOException e) {
            return false;
        }
    }

    public boolean isSuspiciousEnvironment() {
        String javaCommand = System.getProperty("sun.java.command", "");
        if (javaCommand.toLowerCase().contains("debug")) {
            return true;
        }

        String javaHome = System.getProperty("java.home", "");
        if (javaHome.toLowerCase().contains("debug")) {
            return true;
        }

        return false;
    }

    public boolean detectTimingAnomaly() {
        long start = System.currentTimeMillis();
        
        int sum = 0;
        for (int i = 0; i < 1000; i++) {
            sum += i;
        }
        
        long end = System.currentTimeMillis();
        long duration = end - start;

        return duration > TIMING_THRESHOLD_MS;
    }

    private void handleDebuggerDetection(String reason) {
        logger.error("SECURITY ALERT: {} - Shutting down application", reason);
        
        if ("prod".equals(activeProfile)) {
            System.exit(1);
        } else {
            logger.warn("Debugger detected but not in production mode - continuing execution");
        }
    }
}
