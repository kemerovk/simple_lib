package me.project.infosysadmin.controller;

import me.project.infosysadmin.dto.AuthorDto;
import me.project.infosysadmin.model.Author;
import me.project.infosysadmin.repository.AuthorRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/authors")
public class AuthorController {

    private final AuthorRepository authorRepository;

    public AuthorController(AuthorRepository authorRepository) {
        this.authorRepository = authorRepository;
    }

    @GetMapping
    public List<AuthorDto> getAllAuthors() {
        return authorRepository.findAll()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @PostMapping
    public AuthorDto createAuthor(@RequestBody Author author) {
        Author saved = authorRepository.save(author);
        return toDto(saved);
    }

    private AuthorDto toDto(Author author) {
        return new AuthorDto(
                author.getId(),
                author.getName(),
                author.getBirthYear()
        );
    }
}
