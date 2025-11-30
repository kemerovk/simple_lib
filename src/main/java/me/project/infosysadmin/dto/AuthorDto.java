package me.project.infosysadmin.dto;

public record AuthorDto(
        Integer id,   // <-- Добавлено
        String name,
        Integer birthYear
) {}