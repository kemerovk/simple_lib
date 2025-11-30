package me.project.infosysadmin.repository;

import me.project.infosysadmin.model.Author;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthorRepository extends JpaRepository<Author, Integer> {
}
