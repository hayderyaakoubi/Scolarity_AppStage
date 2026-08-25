package scolarite.Repositories;

import org.springframework.data.repository.CrudRepository;

import scolarite.Models.Etudiants;
import scolarite.Models.LettreAffectation;


public interface LettreAffectationRepositorie extends CrudRepository<LettreAffectation, Integer> {

	LettreAffectation findByEtudiant(Etudiants etudiant);
}
