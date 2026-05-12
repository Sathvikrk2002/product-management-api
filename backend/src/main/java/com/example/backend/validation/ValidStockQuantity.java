package com.example.backend.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.*;

@Documented
@Constraint(validatedBy = ValidStockQuantityValidator.class)
@Target({ElementType.FIELD, ElementType.METHOD})
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidStockQuantity {
    String message() default "Stock quantity must be greater than or equal to zero";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}
