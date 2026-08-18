package com.hrit.gan.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.beans.factory.annotation.Autowired; // 1. Hire the wiring tool
import com.hrit.gan.model.ExecutionMetric;
import com.hrit.gan.model.NetworkNode;
import com.hrit.gan.repository.NetworkNodeRepository; // 2. Import your bridge

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class MonitorControl {

    
    @Autowired
    private NetworkNodeRepository repository;
    
   @GetMapping("/api/nodes")
   public List<NetworkNode> getAllNodes() {
        
        return repository.findAll();
   }

   @PostMapping("/api/nodes")
   public NetworkNode addnode(@RequestBody NetworkNode newNode) {
        
      
        return repository.save(newNode); 
        
    }
    @DeleteMapping("api/nodes/{id}")
    public void removeNode(@PathVariable Integer id){
        repository.deleteById(id);
    }
  @PutMapping("/api/nodes/{id}")
// IF YOU ARE MISSING @RequestBody HERE, SPRING BOOT WILL THROW A 400
public NetworkNode updateNode(@PathVariable Integer id, @RequestBody NetworkNode updatedNode) {
    NetworkNode existingNode = repository.findById(id).orElseThrow();
    existingNode.setRegionName(updatedNode.getRegionName());
    existingNode.setHealthy(updatedNode.isHealthy());
    return repository.save(existingNode);
}
   @GetMapping("/api/metrics")
   public List<ExecutionMetric> getAllMetrics() {
       return List.of(
           new ExecutionMetric("a", 0.55, 2),
           new ExecutionMetric("b", 0.43, 4),
           new ExecutionMetric("c", 0.42, 7)
       );
   }
}