package com.hrit.gan.model;

public class ExecutionMetric {
    private String binary;
    private double timeElapsedMs;
    private int spaceComplexityBytes;

    public ExecutionMetric(String binary, double timeElapsedMs, int spaceComplexityBytes){
        this.binary=binary;
        this.timeElapsedMs=timeElapsedMs;
        this.spaceComplexityBytes=spaceComplexityBytes;
    }

    public String getBinary() {
        return this.binary;
    }

    public void setBinary(String binary) {
        this.binary = binary;
    }

    public double getTimeElapsedMs() {
        return this.timeElapsedMs;
    }

    public void setTimeElapsedMs(double timeElapsedMs) {
        this.timeElapsedMs = timeElapsedMs;
    }

    public int getSpaceComplexityBytes() {
        return this.spaceComplexityBytes;
    }

    public void setSpaceComplexityBytes(int spaceComplexityBytes) {
        this.spaceComplexityBytes = spaceComplexityBytes;
    }

    
}
