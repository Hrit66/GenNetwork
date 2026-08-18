package com.hrit.gan.model;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class NetworkNode {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String regionName;
    @JsonProperty("isHealthy")
    private boolean isHealthy;
    
    public NetworkNode(Integer id,String regionName,boolean isHealthy){
        this.id = id;
        this.regionName = regionName;
        this.isHealthy = isHealthy;
    }
    public NetworkNode(){}

    public Integer getId(){
        return id;
    }
    public String getRegionName(){
        return this.regionName;
    }
    public boolean isHealthy(){
        return this.isHealthy;
    }


    public void setId(Integer id){
        this.id=id;
    }
    public void setRegionName(String regionName){
        this.regionName=regionName;
    }
    public void setHealthy(boolean isHealthy){
        this.isHealthy = isHealthy;
    }
}
