package com.jobtrack.jobtrack_backend.mapper;


import com.jobtrack.jobtrack_backend.dto.ApplicationDTO;
import com.jobtrack.jobtrack_backend.entity.Application;
import org.springframework.stereotype.Component;

import java.util.List;


@Component

public class ApplicationMapper {


    public ApplicationDTO toDto (Application application){
        ApplicationDTO dto= new ApplicationDTO();
        dto.setId(application.getId());
        dto.setCompany(application.getCompany());
        dto.setRole(application.getRole());
        dto.setApplicationDate(application.getApplicationDate());
        dto.setStatus(application.getStatus());
        return dto;
    }

    public List<ApplicationDTO> toDtoList (List< Application >applications){
        return applications.stream().map(this::toDto).toList();
    }

    public Application toEntity (ApplicationDTO dto){
        Application application= new Application();
        application.setCompany(dto.getCompany());
        application.setRole(dto.getRole());
        application.setApplicationDate(dto.getApplicationDate());
        application.setStatus(dto.getStatus());
        return application;
    }

    public List<Application> toEntityList (List< ApplicationDTO > dtos){
        return dtos.stream().map(this::toEntity).toList();
    }

}
