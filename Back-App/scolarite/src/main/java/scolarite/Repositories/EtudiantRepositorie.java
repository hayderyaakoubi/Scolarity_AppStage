package scolarite.Repositories;

import org.springframework.data.repository.CrudRepository;

import scolarite.Models.Etudiants;

public interface EtudiantRepositorie extends CrudRepository<Etudiants, Integer> {
  
	Etudiants findById(int id);
	Etudiants findByNumCin(String cin);
	
}
