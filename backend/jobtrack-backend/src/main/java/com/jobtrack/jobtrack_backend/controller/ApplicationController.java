package com.jobtrack.jobtrack_backend.controller;

import com.jobtrack.jobtrack_backend.dto.ApplicationDTO;
import com.jobtrack.jobtrack_backend.service.ApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService service;

    public ApplicationController(ApplicationService service){
        this.service=service;
    }

    @GetMapping("/fetch")
    public List<ApplicationDTO> getAllApplications(){
        return service.getAllApplications();
    }

    @GetMapping("/fetchbyId/{id}")
    public ApplicationDTO getApplicationById(@PathVariable Long id){
        return service.getApplicationById(id);
    }

    @PostMapping("/save")
    public ApplicationDTO saveApplication(@RequestBody ApplicationDTO dto){
        return service.saveApplication(dto);
    }

    @PutMapping("/update/{id}")
    public ApplicationDTO updateApplication(@PathVariable Long id, @RequestBody ApplicationDTO dto){
        return service.updateApplication(id,dto);

    }

    @DeleteMapping("/delete/{id}")
    public String deleteApplicationById(@PathVariable Long id){
         return service.deleteApplicationById(id);
    }
}
