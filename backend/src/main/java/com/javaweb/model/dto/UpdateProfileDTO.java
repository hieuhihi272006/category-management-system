package com.javaweb.model.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateProfileDTO {

    @NotBlank(message = "UserName can not be blank")
    private String name;

    @NotBlank(message = "Phone number can not be blank")
    private String phoneNumber;

    private String address;

    private String email;
}
