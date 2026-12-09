package com.jobtrack.jobtrack_backend.service;


import com.jobtrack.jobtrack_backend.dto.ApplicationDTO;
import com.jobtrack.jobtrack_backend.entity.Application;
import com.jobtrack.jobtrack_backend.mapper.ApplicationMapper;
import com.jobtrack.jobtrack_backend.repository.ApplicationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;


import java.util.List;

@Service
public class ApplicationService {


    private final ApplicationRepository repo;
    private final ApplicationMapper mapper;

    public ApplicationService(ApplicationRepository repo, ApplicationMapper mapper){
        this.repo=repo;
        this.mapper=mapper;
    }

    //retrieve all data

    public List<ApplicationDTO> getAllApplications(){
        List<Application> applications = repo.findAll();
        return mapper.toDtoList(applications);
    }

    //add data

    public ApplicationDTO saveApplication(ApplicationDTO dto){
        Application application= repo.save(mapper.toEntity(dto));
        return mapper.toDto((application));
    }

    //update status

    public ApplicationDTO updateApplication(Long id,ApplicationDTO dto){

        Application application=repo.findById(id).
                orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Application not found"));

        application.setCompany(dto.getCompany());
        application.setRole(dto.getRole());
        application.setApplicationDate(dto.getApplicationDate());
        application.setStatus(dto.getStatus());


        return mapper.toDto(repo.save(application));


    }

    public ApplicationDTO getApplicationById(Long id) {
        Application application = repo.findById(id).
                orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Application not found"));

        return mapper.toDto(application);

    }

    public String deleteApplicationById(Long id) {
        Application application = repo.findById(id).
                orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Application not found"));

        repo.delete(application);

        return "Application of id "+ id +" deleted";

    }
}
