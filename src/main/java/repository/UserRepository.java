package repository;

import entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.CrudRepository;
import org.springframework.web.bind.annotation.CrossOrigin;


public interface UserRepository extends JpaRepository<User, Integer> {
}
