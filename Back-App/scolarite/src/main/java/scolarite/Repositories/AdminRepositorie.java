package scolarite.Repositories;

import org.springframework.data.repository.CrudRepository;

import scolarite.Models.Admin;


public interface AdminRepositorie extends CrudRepository<Admin, Integer> {
	
	Admin findByEmail(String email);

}
