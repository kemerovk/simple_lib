package me.project.infosysadmin.dto;

import java.time.LocalDate;
import java.util.Set;

public record BookDto(
        Integer id,
        String title,
        LocalDate publishedAt,
        String description,
        AuthorDto author,  // вместо String
        Set<GenreDto> genres  // вместо Set<String>
) {}