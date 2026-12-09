package com.jobtrack.jobtrack_backend.repository;

import com.jobtrack.jobtrack_backend.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApplicationRepository extends JpaRepository<Application,Long> {
}
