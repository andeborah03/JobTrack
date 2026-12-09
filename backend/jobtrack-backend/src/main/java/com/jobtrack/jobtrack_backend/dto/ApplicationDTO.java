package com.jobtrack.jobtrack_backend.dto;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import lombok.Data;

import java.time.LocalDate;


@JsonPropertyOrder({
        "id",
        "company",
        "role",
        "applicationDate",
        "status"
})

@Data
public class ApplicationDTO {

    private Long id;
    private String company;
    private String role;
    private LocalDate applicationDate;
    private String status;
}
