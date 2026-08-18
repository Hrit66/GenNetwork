package com.hrit.gan.repository;
import com.hrit.gan.model.NetworkNode;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NetworkNodeRepository extends JpaRepository<NetworkNode, Integer>{
    
}
