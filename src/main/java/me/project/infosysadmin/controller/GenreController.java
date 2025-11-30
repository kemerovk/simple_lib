package me.project.infosysadmin.controller;

import me.project.infosysadmin.dto.GenreDto;
import me.project.infosysadmin.model.Genre;
import me.project.infosysadmin.repository.GenreRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/genres")
public class GenreController {

    private final GenreRepository genreRepository;

    public GenreController(GenreRepository genreRepository) {
        this.genreRepository = genreRepository;
    }

    @GetMapping
    public List<GenreDto> getAllGenres() {
        return genreRepository.findAll()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @PostMapping
    public GenreDto createGenre(@RequestBody Genre genre) {
        Genre saved = genreRepository.save(genre);
        return toDto(saved);
    }

    private GenreDto toDto(Genre genre) {
        return new GenreDto(
                genre.getId(),
                genre.getName()
        );
    }
}
