package me.project.infosysadmin.dto;
import java.time.LocalDate;
import java.util.Set;

public record CreateBookRequest(
        String title,
        String isbn,
        LocalDate publishedAt,
        String description,
        Long authorId,
        Set<Long> genreIds
) {}