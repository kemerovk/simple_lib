package me.project.infosysadmin.dto;
import java.time.LocalDate;
import java.util.Set;

public record CreateBookRequest(
        String title,
        LocalDate publishedAt,
        String description,
        Integer authorId,
        Set<Integer> genreIds
) {}