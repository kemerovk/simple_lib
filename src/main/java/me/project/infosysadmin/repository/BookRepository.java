package me.project.infosysadmin.repository;

import me.project.infosysadmin.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookRepository extends JpaRepository<Book, Integer> {
}
