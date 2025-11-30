package me.project.infosysadmin.service;

import me.project.infosysadmin.dto.AuthorDto;
import me.project.infosysadmin.dto.BookDto;
import me.project.infosysadmin.dto.CreateBookRequest;
import me.project.infosysadmin.dto.GenreDto;
import me.project.infosysadmin.model.Author;
import me.project.infosysadmin.model.Book;
import me.project.infosysadmin.model.Genre;
import me.project.infosysadmin.repository.AuthorRepository;
import me.project.infosysadmin.repository.BookRepository;
import me.project.infosysadmin.repository.GenreRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@Transactional
public class BookService {

    private final BookRepository bookRepository;
    private final AuthorRepository authorRepository;
    private final GenreRepository genreRepository;

    public BookService(BookRepository bookRepository,
                       AuthorRepository authorRepository,
                       GenreRepository genreRepository) {
        this.bookRepository = bookRepository;
        this.authorRepository = authorRepository;
        this.genreRepository = genreRepository;
    }

    @Transactional(readOnly = true)
    public List<BookDto> getAllBooks() {
        return bookRepository.findAll().stream()
                .map(this::toDto)
                .toList();
    }

    public BookDto createBook(CreateBookRequest request) {
        Author author = authorRepository.findById(request.authorId())
                .orElseThrow(() -> new IllegalArgumentException("Author not found with ID: " + request.authorId()));

        Set<Genre> genres = new HashSet<>(genreRepository.findAllById(request.genreIds()));
        if (genres.size() != request.genreIds().size()) {
            throw new IllegalArgumentException("One or more genres not found");
        }

        Book book = new Book();
        return getBookDto(request, author, genres, book);
    }

    private BookDto getBookDto(CreateBookRequest request, Author author, Set<Genre> genres, Book book) {
        book.setTitle(request.title());
        book.setPublishedAt(request.publishedAt());
        book.setDescription(request.description());
        book.setAuthor(author);
        book.setGenres(genres);

        Book saved = bookRepository.save(book);
        return toDto(saved);
    }

    @Transactional(readOnly = true)
    public BookDto getBookById(int id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Book not found with ID: " + id));
        return toDto(book);
    }

    public BookDto updateBook(int id, CreateBookRequest request) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Book not found with ID: " + id));

        Author author = authorRepository.findById(request.authorId())
                .orElseThrow(() -> new IllegalArgumentException("Author not found with ID: " + request.authorId()));

        Set<Genre> genres = new HashSet<>(genreRepository.findAllById(request.genreIds()));
        if (genres.size() != request.genreIds().size()) {
            throw new IllegalArgumentException("One or more genres not found");
        }

        return getBookDto(request, author, genres, book);
    }

    public void deleteBook(int id) {
        if (!bookRepository.existsById(id)) {
            throw new IllegalArgumentException("Book not found with ID: " + id);
        }
        bookRepository.deleteById(id);
    }

    private BookDto toDto(Book book) {
        AuthorDto authorDto = new AuthorDto(
                book.getAuthor().getId(),
                book.getAuthor().getName(),
                book.getAuthor().getBirthYear()
        );

        Set<GenreDto> genreDtos = book.getGenres().stream()
                .map(g -> new GenreDto(g.getId(), g.getName()))
                .collect(Collectors.toSet());

        return new BookDto(
                book.getId(),
                book.getTitle(),
                book.getPublishedAt(),
                book.getDescription(),
                authorDto,
                genreDtos
        );
    }
}
